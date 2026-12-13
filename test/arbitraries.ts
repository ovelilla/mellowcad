import fc from "fast-check"
import {
  createBlockDefinition,
  createSpline,
  splineWithoutFitData,
  hasThickness,
  MTEXT_ATTACHMENTS,
  mtextContents,
  TEXT_JUSTIFICATIONS,
  withDeltaZ,
  withElevation,
  withNormal,
  withLinetypeScale,
  withThickness,
  type ArcEntity,
  type ArrayParameters,
  type ArrayPathPiece,
  type AttributeDefinitionEntity,
  type AttributeModes,
  type BlockAttribute,
  type CircleEntity,
  type PointEntity,
  type Solid2dEntity,
  type WipeoutEntity,
  type XlineEntity,
  type RayEntity,
  type ImageEntity,
  type MTextAttachment,
  type TableCell,
  type TableEntity,
  type MLeaderEntity,
  createMLeader,
  type LeaderEntity,
  type DimensionEntity,
  type EllipseEntity,
  type Entity,
  type HatchEntity,
  type InsertEntity,
  type InsertGrid,
  type LineEntity,
  type MTextEntity,
  type PolylineEntity,
  type Polyline3dEntity,
  type Face3dEntity,
  type PolygonMeshEntity,
  polygonMeshSmoothed,
  isPolygonMeshRefusal,
  type RegionEntity,
  type Solid3dEntity,
  type SolidPrimitive,
  type SplineEntity,
  type TextEntity,
  polylineFitted,
  polylineSplined,
  polyline3dSplined,
} from "../cad/domain/entities"
import { arrayPathOfPieces } from "../cad/domain/arrays"
import { DEFAULT_HATCH_PATTERN_ID } from "../cad/domain/hatchPatterns"
import { HATCH_GRADIENT_NAMES } from "../cad/domain/hatchGradients"
import { DEFAULT_LAYER_ID } from "../cad/domain/layers"
import { DEFAULT_TEXT_STYLE_ID } from "../cad/domain/textStyles"
import { DEFAULT_DIM_STYLE_ID } from "../cad/domain/dimStyles"
import { DEFAULT_DOCUMENT_SETTINGS, LengthUnit } from "../cad/domain/units"
import { COLOR_BYLAYER } from "../cad/domain/colors"
import { LINETYPES, LINETYPE_BYLAYER } from "../cad/domain/linetypes"
import { LINEWEIGHTS, LINEWEIGHT_BYLAYER } from "../cad/domain/lineweights"
import type { Vec2 } from "../cad/geometry/Vec2"
import type { PlanarCurve } from "../cad/geometry/planarCurves"
import type { RegionFace } from "../cad/geometry/planarRegions"
import { arbitraryAxis, axesToWorld } from "../cad/geometry/ocs"
import { Vec3, add3, dot3, scale3, sub3 } from "../cad/geometry/Vec3"
import { curveBox, curveMapped } from "../cad/geometry/planarCurves"
import { railTangent } from "../cad/geometry/railSweeps"
import {
  type Brep,
  boxBrep,
  brepBox,
  brepMapped,
  roundBrep,
  sphereBrep,
} from "../cad/geometry/solids"
import {
  PlanarProfile,
  extrusionBrep,
  revolutionBrep,
  revolveSide,
} from "../cad/geometry/sweeps"
import { createSolid } from "../cad/domain/solids"
import type { DrawingSnapshot } from "../cad/serialization/drawingFile"
import { snapshotOf } from "./builders"

/**
 * Generators for property-based tests.
 *
 * Coordinates are deliberately *well-conditioned*: bounded magnitude and two
 * decimals. Feeding a geometry kernel the full double range proves little —
 * every algebraic identity dies to catastrophic cancellation at 1e300 — while
 * hiding the real bugs (wrong branch, wrong sign, wrong winding) behind
 * floating-point noise. Robustness against extreme input is asserted
 * separately, as "does not throw / returns null", using {@link wildCoordinate}.
 */

/** Bounded, two-decimal coordinate: realistic drawing values, stable algebra. */
export const coordinate: fc.Arbitrary<number> = fc
  .integer({ min: -100_000, max: 100_000 })
  .map((n) => n / 100)

/** Any finite double, for "must not crash / must degrade gracefully" checks. */
export const wildCoordinate: fc.Arbitrary<number> = fc.double({
  noNaN: true,
  noDefaultInfinity: true,
})

/** A Z value, zero as often as not: most drawings are flat. */
export const zValue: fc.Arbitrary<number> = fc.oneof(fc.constant(0), coordinate)

export const point: fc.Arbitrary<Vec2> = fc
  .tuple(coordinate, coordinate)
  .map(([x, y]) => ({ x, y }))

export const wildPoint: fc.Arbitrary<Vec2> = fc
  .tuple(wildCoordinate, wildCoordinate)
  .map(([x, y]) => ({ x, y }))

/** Radians over a full turn, including the exact axis angles. */
export const angle: fc.Arbitrary<number> = fc.oneof(
  {
    weight: 3,
    arbitrary: fc.double({ min: 0, max: 2 * Math.PI, noNaN: true }),
  },
  {
    weight: 1,
    arbitrary: fc.constantFrom(
      0,
      Math.PI / 4,
      Math.PI / 2,
      Math.PI,
      (3 * Math.PI) / 2
    ),
  }
)

/** A length that never collapses to zero, so segments/radii stay meaningful. */
export const positiveLength: fc.Arbitrary<number> = fc
  .integer({ min: 1, max: 100_000 })
  .map((n) => n / 100)

/**
 * Two points guaranteed to be a real distance apart, built polar-style rather
 * than by filtering so generation never stalls near the degenerate case.
 */
export const distinctPoints: fc.Arbitrary<readonly [Vec2, Vec2]> = fc
  .tuple(point, angle, positiveLength)
  .map(([a, theta, length]) => [
    a,
    { x: a.x + Math.cos(theta) * length, y: a.y + Math.sin(theta) * length },
  ])

/** Three points that are not collinear, so a circumcircle always exists. */
export const nonCollinearPoints: fc.Arbitrary<readonly [Vec2, Vec2, Vec2]> = fc
  .tuple(point, positiveLength, angle, angle, angle)
  .map(([center, radius, a, b, c]) => {
    // Three distinct angles on a common circle can never be collinear.
    const spread = [
      a,
      a + Math.PI / 3 + (b % 1),
      a + (2 * Math.PI) / 3 + (c % 1),
    ]
    return spread.map((theta) => ({
      x: center.x + Math.cos(theta) * radius,
      y: center.y + Math.sin(theta) * radius,
    })) as unknown as readonly [Vec2, Vec2, Vec2]
  })

/** Bulge values spanning gentle curves through to the semicircle limit. */
/** A polyline segment's width: often none, else up to a few units. */
export const width: fc.Arbitrary<number> = fc.oneof(
  fc.constant(0),
  fc.double({ min: 0.01, max: 20, noNaN: true })
)

export const bulge: fc.Arbitrary<number> = fc
  .integer({ min: -300, max: 300 })
  .map((n) => n / 100)

function withId<T extends Entity>(entity: Omit<T, "id">, id: string): T {
  return { ...entity, id } as T
}

export const lineEntity: fc.Arbitrary<LineEntity> = distinctPoints.map(
  ([start, end]) =>
    withId<LineEntity>(
      { type: "line", layerId: DEFAULT_LAYER_ID, start, end },
      "line"
    )
)

export const circleEntity: fc.Arbitrary<CircleEntity> = fc
  .tuple(point, positiveLength)
  .map(([center, radius]) =>
    withId<CircleEntity>(
      { type: "circle", layerId: DEFAULT_LAYER_ID, center, radius },
      "circle"
    )
  )

/** A 2D solid: four corners, a triangle's last two one point a third of the time. */
export const solid2dEntity: fc.Arbitrary<Solid2dEntity> = fc
  .tuple(point, point, point, point, fc.boolean(), fc.boolean())
  .map(([a, b, c, d, triangle, other]) =>
    withId<Solid2dEntity>(
      {
        type: "solid2d",
        layerId: DEFAULT_LAYER_ID,
        corners: [a, b, c, triangle && other ? { x: c.x, y: c.y } : d],
      },
      "solid2d"
    )
  )

/**
 * An XLINE or a RAY: a base and a unit direction, out of the plan a quarter
 * of the time.
 */
function infiniteLineEntity<T extends XlineEntity | RayEntity>(
  type: T["type"]
): fc.Arbitrary<T> {
  return fc
    .tuple(
      point,
      fc.double({ min: -Math.PI, max: Math.PI, noNaN: true }),
      fc.oneof(
        { weight: 3, arbitrary: fc.constant(0) },
        {
          weight: 1,
          arbitrary: fc.double({ min: -1.2, max: 1.2, noNaN: true }),
        }
      )
    )
    .map(([base, angle, tilt]) => {
      const flat = Math.cos(tilt)
      // + 0: a -0 (an angle of -0) would not survive JSON.
      const direction = {
        x: Math.cos(angle) * flat + 0,
        y: Math.sin(angle) * flat + 0,
      }
      return withId<T>(
        {
          type,
          layerId: DEFAULT_LAYER_ID,
          base,
          direction,
          ...(tilt !== 0 ? { directionZ: Math.sin(tilt) } : {}),
        } as Omit<T, "id">,
        type
      )
    })
}

export const xlineEntity = infiniteLineEntity<XlineEntity>("xline")
export const rayEntity = infiniteLineEntity<RayEntity>("ray")

/** A wipeout: three to six vertices, in its plane. */
export const wipeoutEntity: fc.Arbitrary<WipeoutEntity> = fc
  .array(point, { minLength: 3, maxLength: 6 })
  .map((vertices) =>
    withId<WipeoutEntity>(
      { type: "wipeout", layerId: DEFAULT_LAYER_ID, vertices },
      "wipeout"
    )
  )

/**
 * An image: a turned, scaled frame of 1 to 400 pixels a side, mirrored a
 * third of the time, with a path or none, and what DXF keeps or not.
 */
export const imageEntity: fc.Arbitrary<ImageEntity> = fc
  .record({
    position: point,
    angle: fc.double({ min: 0, max: 6, noNaN: true }),
    pixel: fc.double({ min: 0.01, max: 10, noNaN: true }),
    mirrored: fc.boolean(),
    width: fc.integer({ min: 1, max: 400 }),
    height: fc.integer({ min: 1, max: 400 }),
    path: fc.constantFrom("", "pic.bmp", "C:\\maps\\WorldMap.TIF"),
    kept: fc.boolean(),
  })
  .map(({ position, angle, pixel, mirrored, width, height, path, kept }) => {
    const c = Math.cos(angle) * pixel
    const s = Math.sin(angle) * pixel
    return withId<ImageEntity>(
      {
        type: "image",
        layerId: DEFAULT_LAYER_ID,
        position,
        u: { x: c, y: s },
        // 0 − s, never −0, which a file reads back as 0.
        v: mirrored ? { x: s, y: 0 - c } : { x: 0 - s, y: c },
        width,
        height,
        image: {
          name: "pic",
          path,
          ...(kept ? { pixelSize: 0.352734, units: 2 } : {}),
        },
        ...(kept
          ? {
              display: 15,
              brightness: 60,
              contrast: 40,
              fade: 10,
              clip: {
                polygonal: true,
                points: [
                  { x: -0.5, y: -0.5 },
                  { x: width - 0.5, y: -0.5 },
                  { x: -0.5, y: height - 0.5 },
                ],
              },
            }
          : {}),
      },
      "image"
    )
  })

/**
 * A table: one to four rows and columns, turned, its first row's cells
 * spanned into one a third of the time, a text, a block or nothing in each
 * cell, with or without its own overrides.
 */
export const tableEntity: fc.Arbitrary<TableEntity> = fc
  .record({
    position: point,
    angle: fc.double({ min: 0, max: 6, noNaN: true }),
    rows: fc.array(fc.double({ min: 1, max: 30, noNaN: true }), {
      minLength: 1,
      maxLength: 4,
    }),
    columns: fc.array(fc.double({ min: 1, max: 60, noNaN: true }), {
      minLength: 1,
      maxLength: 4,
    }),
    spanned: fc.boolean(),
    scaled: fc.boolean(),
    contents: fc.array(fc.constantFrom("", "A", "10", "B1", "two\\Plines"), {
      minLength: 16,
      maxLength: 16,
    }),
  })
  .map(({ position, angle, rows, columns, spanned, scaled, contents }) => {
    const row = (textHeight: number, alignment: MTextAttachment) => ({
      textStyleId: DEFAULT_TEXT_STYLE_ID,
      textHeight,
      alignment,
    })
    const cells: TableCell[] = []
    for (let r = 0; r < rows.length; r++) {
      for (let c = 0; c < columns.length; c++) {
        const content = contents[(r * columns.length + c) % contents.length]
        const covered = spanned && r === 0 && c > 0
        cells.push(
          covered
            ? { merged: true }
            : {
                ...(spanned && r === 0 && c === 0 && columns.length > 1
                  ? { span: { columns: columns.length, rows: 1 } }
                  : {}),
                ...(content === "B1"
                  ? { block: { blockId: "B1", scale: 1, autoFit: true } }
                  : content
                    ? { text: content }
                    : {}),
                ...(scaled ? { textHeight: 9 } : {}),
              }
        )
      }
    }
    return withId<TableEntity>(
      {
        type: "table",
        layerId: DEFAULT_LAYER_ID,
        position,
        direction: { x: Math.cos(angle), y: Math.sin(angle) },
        rowHeights: rows,
        columnWidths: columns,
        cells,
        style: {
          name: "Standard",
          horizontalMargin: 1.5,
          verticalMargin: 1.5,
          data: row(4.5, "tc"),
          title: row(6, "mc"),
          header: row(4.5, "mc"),
        },
        ...(scaled
          ? {
              overrides: {
                horizontalMargin: 3,
                verticalMargin: 3,
                textHeights: { data: 9, title: 12, header: 9 },
              },
            }
          : {}),
      },
      "table"
    )
  })

/**
 * A multileader: one or two branches of one or two leader lines, straight,
 * a spline or none, its dogleg on or off, an MTEXT, a block or nothing.
 */
export const mleaderEntity: fc.Arbitrary<MLeaderEntity> = fc
  .record({
    landing: point,
    angle: fc.double({ min: 0, max: 6, noNaN: true }),
    tips: fc.array(fc.array(point, { minLength: 1, maxLength: 3 }), {
      minLength: 1,
      maxLength: 2,
    }),
    two: fc.boolean(),
    path: fc.constantFrom(
      "straight" as const,
      "spline" as const,
      "none" as const
    ),
    dogleg: fc.boolean(),
    content: fc.constantFrom("mtext", "block", "none"),
    turned: fc.double({ min: 0, max: 6, noNaN: true }),
  })
  .map(({ landing, angle, tips, two, path, dogleg, content, turned }) => {
    const direction = { x: Math.cos(angle), y: Math.sin(angle) }
    const branch = (sign: number) => ({
      landing,
      // + 0: a -0 would not survive JSON.
      direction: { x: direction.x * sign + 0, y: direction.y * sign + 0 },
      doglegLength: 8,
      lines: tips,
    })
    const at = {
      x: landing.x + direction.x * 10,
      y: landing.y + direction.y * 10,
    }
    return withId<MLeaderEntity>(
      {
        ...createMLeader(two ? [branch(1), branch(-1)] : [branch(1)], {
          id: "",
          layerId: DEFAULT_LAYER_ID,
          path,
          dogleg,
          ...(content === "mtext"
            ? {
                content: {
                  kind: "mtext" as const,
                  position: at,
                  contents: "A\\PB",
                  height: 2.5,
                  width: 0,
                  rotation: turned,
                  attachment: "tl" as const,
                  lineSpacingStyle: "atLeast" as const,
                  lineSpacingFactor: 1,
                  styleId: DEFAULT_TEXT_STYLE_ID,
                },
              }
            : content === "block"
              ? {
                  content: {
                    kind: "block" as const,
                    blockId: "B1",
                    position: at,
                    scaleX: -1,
                    scaleY: 2,
                    rotation: turned,
                  },
                }
              : {}),
        }),
      },
      "mleader"
    )
  })

/**
 * A leader: two to five vertices, straight or a spline, with or without an
 * arrowhead, its hook, horizontal, annotation (an id the drawing need not
 * hold), text size, offsets and overrides each there half the time.
 */
export const leaderEntity: fc.Arbitrary<LeaderEntity> = fc
  .record({
    vertices: fc.array(point, { minLength: 2, maxLength: 5 }),
    arrow: fc.boolean(),
    spline: fc.boolean(),
    hook: fc.boolean(),
    horizontal: fc.option(angle, { nil: undefined }),
    annotation: fc.option(
      fc.record({
        kind: fc.constantFrom("mtext" as const, "block" as const),
        id: fc.constantFrom("e1", "e2"),
      }),
      { nil: undefined }
    ),
    textWidth: fc.option(fc.double({ min: 0, max: 100, noNaN: true }), {
      nil: undefined,
    }),
    textOffset: fc.option(point, { nil: undefined }),
    blockOffset: fc.option(point, { nil: undefined }),
    textAbove: fc.option(fc.boolean(), { nil: undefined }),
    scale: fc.option(fc.double({ min: 0.1, max: 100, noNaN: true }), {
      nil: undefined,
    }),
  })
  .map((r) =>
    withId<LeaderEntity>(
      {
        type: "leader",
        layerId: DEFAULT_LAYER_ID,
        vertices: r.vertices,
        arrow: r.arrow,
        spline: r.spline,
        hook: r.hook && r.vertices.length > 2,
        ...(r.horizontal ? { horizontal: r.horizontal } : {}),
        ...(r.annotation ? { annotation: r.annotation } : {}),
        ...(r.textWidth !== undefined
          ? { textWidth: r.textWidth, textHeight: r.textWidth / 4 }
          : {}),
        ...(r.textOffset ? { textOffset: r.textOffset } : {}),
        ...(r.blockOffset ? { blockOffset: r.blockOffset } : {}),
        styleId: DEFAULT_DIM_STYLE_ID,
        ...(r.textAbove !== undefined || r.scale !== undefined
          ? {
              overrides: {
                ...(r.textAbove !== undefined
                  ? { textAbove: r.textAbove }
                  : {}),
                ...(r.scale !== undefined ? { scale: r.scale } : {}),
              },
            }
          : {}),
      },
      "leader"
    )
  )

/** A point object, its DXF 50 at 0 half the time. */
export const pointEntity: fc.Arbitrary<PointEntity> = fc
  .tuple(point, fc.oneof(fc.constant(0), angle))
  .map(([position, xAxisAngle]) =>
    withId<PointEntity>(
      {
        type: "point",
        layerId: DEFAULT_LAYER_ID,
        position,
        ...(xAxisAngle !== 0 ? { xAxisAngle } : {}),
      },
      "point"
    )
  )

export const arcEntity: fc.Arbitrary<ArcEntity> = fc
  .tuple(point, positiveLength, angle, angle)
  .map(([center, radius, startAngle, endAngle]) =>
    withId<ArcEntity>(
      {
        type: "arc",
        layerId: DEFAULT_LAYER_ID,
        center,
        radius,
        startAngle,
        endAngle,
      },
      "arc"
    )
  )

/**
 * Ellipses both whole and swept, with the ratio kept clear of the degenerate
 * ends: at 1 an ellipse is a circle and its major axis stops being determined,
 * and near 0 it collapses to a segment — neither says anything about the
 * algebra the properties are checking.
 */
export const ellipseEntity: fc.Arbitrary<EllipseEntity> = fc
  .tuple(
    point,
    positiveLength,
    angle,
    fc.integer({ min: 5, max: 95 }).map((n) => n / 100),
    fc.option(
      fc.tuple(
        angle,
        // A sweep clear of both ends: zero and a whole turn both *are* a full
        // ellipse, which stores no parameters, so generating one would compare
        // a swept entity against a whole one after any round trip.
        fc.integer({ min: 10, max: 618 }).map((n) => n / 100)
      ),
      { nil: undefined }
    )
  )
  .map(([center, semiMajor, rotation, ratio, params]) =>
    withId<EllipseEntity>(
      {
        type: "ellipse",
        layerId: DEFAULT_LAYER_ID,
        center,
        majorAxis: {
          x: Math.cos(rotation) * semiMajor,
          y: Math.sin(rotation) * semiMajor,
        },
        ratio,
        // The start as the factory stores it, in [0, 2π).
        ...(params
          ? {
              startParam: params[0] % (2 * Math.PI),
              endParam: (params[0] % (2 * Math.PI)) + params[1],
            }
          : {}),
      },
      "ellipse"
    )
  )
/**
 * Both methods, open and closed, with and without end tangents, on derived
 * knots or their own: a fit spline's custom ones, the control data a fit
 * spline leaves (`splineWithoutFitData`), a CV spline's weights. Built
 * through the factory, which is where a CV spline's degree is lowered to fit
 * its vertex count — the only shape the rest of the engine ever sees.
 */
export const splineEntity: fc.Arbitrary<SplineEntity> = fc
  .tuple(
    fc.constantFrom("fit" as const, "cv" as const),
    fc.array(point, { minLength: 2, maxLength: 6 }),
    fc.integer({ min: 1, max: 5 }),
    fc.constantFrom("chord" as const, "sqrtChord" as const, "uniform" as const),
    fc.boolean(),
    fc.option(point, { nil: undefined }),
    fc.option(point, { nil: undefined }),
    fc.constantFrom("derived" as const, "custom" as const, "control" as const),
    fc.array(fc.double({ min: 0.1, max: 10, noNaN: true }), {
      minLength: 9,
      maxLength: 9,
    }),
    fc.boolean()
  )
  .map(
    ([
      method,
      points,
      degree,
      knots,
      closed,
      startTangent,
      endTangent,
      own,
      numbers,
      weighted,
    ]) => {
      // A custom fit spline's parameters, rising by the numbers.
      const params = [0]
      for (let i = 0; i < (closed ? points.length : points.length - 1); i++) {
        params.push(params[i] + numbers[i])
      }
      const first = params[0]
      const last = params[params.length - 1]
      const spline = createSpline(method, points, {
        degree,
        knots,
        closed,
        startTangent,
        endTangent,
        ...(own === "custom"
          ? {
              knotVector: closed
                ? params
                : [first, first, first, ...params, last, last, last],
            }
          : {}),
        id: "spline",
      })
      const shaped = own === "control" ? splineWithoutFitData(spline) : spline
      return weighted && shaped.method === "cv"
        ? { ...shaped, weights: numbers.slice(0, shaped.points.length) }
        : shaped
    }
  )

export const polylineEntity: fc.Arbitrary<PolylineEntity> = fc
  .tuple(
    fc.array(point, { minLength: 2, maxLength: 8 }),
    fc.boolean(),
    fc.option(fc.array(bulge, { minLength: 1, maxLength: 8 }), {
      nil: undefined,
    }),
    fc.option(
      fc.array(fc.tuple(width, width), { minLength: 8, maxLength: 8 }),
      {
        nil: undefined,
      }
    ),
    fc.boolean(),
    fc.option(
      fc.tuple(
        fc.constantFrom("curve", "quadratic", "cubic"),
        fc.integer({ min: -16, max: 16 }).filter((n) => n !== 0),
        fc.option(fc.double({ min: -Math.PI, max: Math.PI, noNaN: true }), {
          nil: null,
        })
      ),
      { nil: undefined }
    )
  )
  .map(([vertices, closed, bulges, widthList, linetypeGeneration, fit]) => {
    // One width pair per segment, as the factory and the file keep them.
    const segments = closed ? vertices.length : vertices.length - 1
    const widths = widthList?.slice(0, segments)
    const entity: PolylineEntity = {
      id: "polyline",
      type: "polyline",
      layerId: DEFAULT_LAYER_ID,
      vertices,
      closed,
      ...(bulges && bulges.some((b) => b !== 0) ? { bulges } : {}),
      ...(widths && widths.some(([s, e]) => s > 0 || e > 0) ? { widths } : {}),
      ...(linetypeGeneration ? { linetypeGeneration: true } : {}),
    }
    if (!fit) return entity
    // PEDIT's Fit or Spline, a tangent given at the first vertex.
    const [kind, perSpan, tangent] = fit
    const tangents = vertices.map((_, i) => (i === 0 ? tangent : null))
    return kind === "curve"
      ? polylineFitted(entity, tangents)
      : (polylineSplined(entity, kind, perSpan, tangents) ?? entity)
  })

export const face3dEntity: fc.Arbitrary<Face3dEntity> = fc
  .tuple(
    fc.array(fc.tuple(point, zValue), { minLength: 4, maxLength: 4 }),
    fc.integer({ min: 0, max: 15 })
  )
  .map(([points, invisibleEdges]) => {
    const [a, b, c, d] = points.map(([p, z]) => ({ ...p, z }))
    return withId<Face3dEntity>(
      {
        type: "face3d",
        layerId: DEFAULT_LAYER_ID,
        corners: [a, b, c, d],
        ...(invisibleEdges ? { invisibleEdges } : {}),
      },
      "face3d"
    )
  })

export const polygonMeshEntity: fc.Arbitrary<PolygonMeshEntity> = fc
  .tuple(
    fc.integer({ min: 2, max: 5 }),
    fc.integer({ min: 2, max: 5 }),
    fc.array(fc.tuple(point, zValue), { minLength: 25, maxLength: 25 }),
    fc.boolean(),
    fc.boolean(),
    // PEDIT's Smooth surface, at SURFU and SURFV.
    fc.option(
      fc.tuple(
        fc.constantFrom(5 as const, 6 as const, 8 as const),
        fc.integer({ min: 2, max: 6 }),
        fc.integer({ min: 2, max: 6 })
      )
    )
  )
  .map(([m, n, points, closedM, closedN, smooth]) => {
    const mesh = withId<PolygonMeshEntity>(
      {
        type: "polygonMesh",
        layerId: DEFAULT_LAYER_ID,
        m,
        n,
        vertices: points.slice(0, m * n).map(([p, z]) => ({ ...p, z })),
        closedM,
        closedN,
      },
      "polygonMesh"
    )
    if (!smooth) return mesh
    const smoothed = polygonMeshSmoothed(mesh, ...smooth)
    return isPolygonMeshRefusal(smoothed) ? mesh : smoothed
  })

export const polyline3dEntity: fc.Arbitrary<Polyline3dEntity> = fc
  .tuple(
    fc.array(fc.tuple(point, zValue), { minLength: 1, maxLength: 8 }),
    fc.boolean()
  )
  .map(([points, closed]) =>
    withId<Polyline3dEntity>(
      {
        type: "polyline3d",
        layerId: DEFAULT_LAYER_ID,
        vertices: points.map(([p, z]) => ({ ...p, z })),
        closed,
      },
      "polyline3d"
    )
  )
  .chain((poly) =>
    fc
      .option(
        fc.tuple(
          fc.constantFrom("quadratic" as const, "cubic" as const),
          fc.integer({ min: 1, max: 16 })
        ),
        { nil: undefined }
      )
      .map((fit) => (fit && polyline3dSplined(poly, fit[0], fit[1])) ?? poly)
  )

export const textEntity: fc.Arbitrary<TextEntity> = fc
  .tuple(
    point,
    fc.string({ minLength: 1, maxLength: 12 }),
    positiveLength,
    angle,
    fc.constantFrom(...TEXT_JUSTIFICATIONS)
  )
  .map(([position, value, height, rotation, justify]) =>
    withId<TextEntity>(
      {
        type: "text",
        layerId: DEFAULT_LAYER_ID,
        position,
        value,
        height,
        rotation,
        justify,
        styleId: DEFAULT_TEXT_STYLE_ID,
      },
      "text"
    )
  )

/** Paragraphs of typed text, so the contents carry `\P` and escapes. */
export const mtextEntity: fc.Arbitrary<MTextEntity> = fc
  .tuple(
    point,
    fc.array(fc.string({ maxLength: 16 }), { minLength: 1, maxLength: 4 }),
    positiveLength,
    fc.oneof(fc.constant(0), positiveLength),
    angle,
    fc.constantFrom(...MTEXT_ATTACHMENTS),
    fc.constantFrom("atLeast" as const, "exactly" as const),
    fc.integer({ min: 1, max: 16 }).map((n) => n / 4)
  )
  .map(
    ([
      position,
      paragraphs,
      height,
      width,
      rotation,
      attachment,
      lineSpacingStyle,
      lineSpacingFactor,
    ]) =>
      withId<MTextEntity>(
        {
          type: "mtext",
          layerId: DEFAULT_LAYER_ID,
          position,
          contents: mtextContents(paragraphs.join("\n")),
          height,
          width,
          rotation,
          attachment,
          lineSpacingStyle,
          lineSpacingFactor,
          styleId: DEFAULT_TEXT_STYLE_ID,
        },
        "mtext"
      )
  )

/** Tags as ATTDEF keeps them: uppercase, no spaces or `!`. */
const attributeTag: fc.Arbitrary<string> =
  fc.stringMatching(/^[A-Z0-9_-]{1,8}$/)

const attributeModes: fc.Arbitrary<AttributeModes> = fc.record({
  invisible: fc.boolean(),
  constant: fc.boolean(),
  verify: fc.boolean(),
  preset: fc.boolean(),
  lockPosition: fc.boolean(),
})

export const attdefEntity: fc.Arbitrary<AttributeDefinitionEntity> = fc
  .tuple(
    point,
    attributeTag,
    fc.string({ maxLength: 12 }),
    fc.string({ maxLength: 12 }),
    positiveLength,
    angle,
    fc.constantFrom(...TEXT_JUSTIFICATIONS),
    attributeModes
  )
  .map(([position, tag, prompt, value, height, rotation, justify, modes]) =>
    withId<AttributeDefinitionEntity>(
      {
        type: "attdef",
        layerId: DEFAULT_LAYER_ID,
        position,
        height,
        rotation,
        justify,
        styleId: DEFAULT_TEXT_STYLE_ID,
        tag,
        prompt,
        value,
        modes,
      },
      "attdef"
    )
  )

const blockAttribute: fc.Arbitrary<BlockAttribute> = fc
  .tuple(
    point,
    attributeTag,
    fc.string({ maxLength: 12 }),
    positiveLength,
    angle,
    fc.boolean(),
    zValue
  )
  .map(([position, tag, value, height, rotation, invisible, elevation]) => ({
    tag,
    value,
    position,
    ...(elevation !== 0 ? { elevation } : {}),
    height,
    rotation,
    justify: "left",
    styleId: DEFAULT_TEXT_STYLE_ID,
    invisible,
    layerId: DEFAULT_LAYER_ID,
  }))

export const dimensionEntity: fc.Arbitrary<DimensionEntity> = fc
  .tuple(
    point,
    point,
    point,
    point,
    angle,
    fc.constantFrom("linear", "aligned", "angular", "radius", "diameter"),
    fc.option(point, { nil: undefined })
  )
  .map(([first, second, linePoint, vertex, rotation, kind, textPoint]) =>
    withId<DimensionEntity>(
      {
        type: "dimension",
        layerId: DEFAULT_LAYER_ID,
        kind: kind as DimensionEntity["kind"],
        first,
        second,
        linePoint,
        // Only an angular dimension carries a vertex, and it is the point every
        // transform is most likely to forget.
        ...(kind === "angular" ? { vertex } : {}),
        // A moved text's point is optional too, so every transform must map it.
        ...(textPoint && kind !== "radius" && kind !== "diameter"
          ? { textPoint }
          : {}),
        rotation,
        styleId: DEFAULT_DIM_STYLE_ID,
      },
      "dim"
    )
  )

const hexColor = fc
  .integer({ min: 0, max: 0xffffff })
  .map((v) => `#${v.toString(16).padStart(6, "0")}`)

/** A gradient fill, or none: a hatch round-trips either way. */
const hatchGradient = fc.option(
  fc.record(
    {
      name: fc.constantFrom(...HATCH_GRADIENT_NAMES),
      colors: fc.tuple(hexColor, hexColor),
      tint: fc.double({ min: 0, max: 1, noNaN: true }),
      angle,
      centered: fc.boolean(),
    },
    { requiredKeys: ["name", "colors", "angle", "centered"] }
  ),
  { nil: undefined }
)

export const hatchEntity: fc.Arbitrary<HatchEntity> = fc
  .tuple(
    fc.array(point, { minLength: 3, maxLength: 6 }),
    fc.array(bulge, { minLength: 3, maxLength: 6 }),
    positiveLength,
    angle,
    point,
    hatchGradient
  )
  .map(([vertices, bulges, patternScale, patternAngle, origin, gradient]) =>
    withId<HatchEntity>(
      {
        type: "hatch",
        layerId: DEFAULT_LAYER_ID,
        loops: [{ vertices, bulges }],
        patternId: gradient ? "SOLID" : DEFAULT_HATCH_PATTERN_ID,
        patternScale,
        patternAngle,
        origin,
        ...(gradient ? { gradient } : {}),
      },
      "hatch"
    )
  )

const count = fc.integer({ min: 1, max: 5 })

const arrayPathPiece: fc.Arbitrary<ArrayPathPiece> = fc.oneof(
  fc.tuple(point, point).map(([a, b]) => ({ kind: "line" as const, a, b })),
  fc
    .tuple(point, positiveLength, angle, angle)
    .map(([center, radius, start, sweep]) => ({
      kind: "arc" as const,
      center,
      radius,
      start,
      sweep,
    }))
)

/** An array's parameters, small counts so that its items stay cheap to derive. */
export const arrayParameters: fc.Arbitrary<ArrayParameters> = fc.oneof(
  fc
    .tuple(
      fc.tuple(count, count, count),
      coordinate,
      coordinate,
      coordinate,
      coordinate,
      angle
    )
    .map(
      ([
        [columns, rows, levels],
        colSpacing,
        rowSpacing,
        rowElevation,
        levelSpacing,
        turn,
      ]) => ({
        kind: "rectangular" as const,
        columns,
        rows,
        colSpacing,
        rowSpacing,
        rowElevation,
        levels,
        levelSpacing,
        axis: { x: Math.cos(turn), y: Math.sin(turn) },
      })
    ),
  fc
    .tuple(
      point,
      point,
      count,
      fc.integer({ min: 1, max: 360 }),
      fc.boolean(),
      fc.boolean()
    )
    .map(([center, basePoint, items, fill, clockwise, rotate]) => ({
      kind: "polar" as const,
      center,
      basePoint,
      items,
      fill,
      clockwise,
      rotate,
    })),
  fc
    .tuple(
      fc.array(arrayPathPiece, { minLength: 1, maxLength: 3 }),
      fc.boolean(),
      fc.constantFrom("divide" as const, "measure" as const),
      count,
      positiveLength,
      fc.boolean()
    )
    .map(([pieces, closed, method, items, spacing, align]) => ({
      pieces,
      closed,
      method,
      items,
      spacing,
      align,
    }))
    .filter(({ pieces, closed }) => arrayPathOfPieces(pieces, closed) !== null)
    .map(({ pieces, closed, ...layout }) => ({
      kind: "path" as const,
      path: arrayPathOfPieces(pieces, closed)!,
      pathId: "path",
      ...layout,
    }))
)

/** A MINSERT's rows and columns, never one cell, spacings of either sign. */
export const insertGrid: fc.Arbitrary<InsertGrid> = fc
  .record({
    columns: fc.integer({ min: 1, max: 6 }),
    rows: fc.integer({ min: 1, max: 6 }),
    columnSpacing: coordinate,
    rowSpacing: coordinate,
  })
  .filter((grid) => grid.columns > 1 || grid.rows > 1)

export const insertEntity: fc.Arbitrary<InsertEntity> = fc
  .tuple(
    point,
    positiveLength,
    fc.oneof(fc.constant(null), positiveLength),
    angle,
    fc.boolean(),
    fc.boolean(),
    fc.array(blockAttribute, { maxLength: 3 }),
    fc.option(arrayParameters, { freq: 3, nil: undefined }),
    fc.option(insertGrid, { freq: 3, nil: undefined })
  )
  .map(([position, x, y, rotation, flipX, flipY, attributes, array, grid]) =>
    withId<InsertEntity>(
      {
        type: "insert",
        layerId: DEFAULT_LAYER_ID,
        blockId: "BLOCK",
        position,
        // Either sign on either axis, and X and Y often one size.
        scaleX: flipX ? -x : x,
        scaleY: (flipY ? -1 : 1) * (y ?? x),
        rotation,
        ...(attributes.length > 0 ? { attributes } : {}),
        ...(array ? { array } : grid ? { grid } : {}),
      },
      "insert"
    )
  )

/**
 * A face of a region: a circle, an ellipse, a polygon with a round hole, or
 * a spline closed by a line — each kind of edge a region keeps.
 */
export const regionFace: fc.Arbitrary<RegionFace> = fc
  .tuple(
    fc.constantFrom("circle", "ellipse", "polygon", "spline"),
    point,
    positiveLength,
    angle,
    fc.integer({ min: 3, max: 6 }),
    fc.boolean()
  )
  .map(([kind, center, radius, turn, sides, holed]): RegionFace => {
    const at = (a: number, r = radius): Vec2 => ({
      x: center.x + r * Math.cos(a),
      y: center.y + r * Math.sin(a),
    })
    switch (kind) {
      case "circle":
        return {
          loops: [
            [
              {
                kind: "arc",
                center,
                radius,
                startAngle: turn,
                sweep: 2 * Math.PI,
              },
            ],
          ],
        }
      case "ellipse":
        return {
          loops: [
            [
              {
                kind: "ellipse",
                center,
                majorAxis: {
                  x: radius * Math.cos(turn),
                  y: radius * Math.sin(turn),
                },
                ratio: 0.5,
                startParam: 0,
                sweep: 2 * Math.PI,
              },
            ],
          ],
        }
      case "polygon": {
        const corners = Array.from({ length: sides }, (_, i) =>
          at(turn + (2 * Math.PI * i) / sides)
        )
        const outline: PlanarCurve[] = corners.map((start, i) => ({
          kind: "line",
          start,
          end: corners[(i + 1) % sides],
        }))
        const hole: PlanarCurve[] = [
          {
            kind: "arc",
            center,
            radius: radius / 4,
            startAngle: 0,
            sweep: -2 * Math.PI,
          },
        ]
        return { loops: holed ? [outline, hole] : [outline] }
      }
      case "spline": {
        const points = [0, 1, 2, 3].map((i) =>
          at(
            turn + (Math.PI * i) / 3,
            i === 1 || i === 2 ? radius * 1.5 : radius
          )
        )
        return {
          loops: [
            [
              {
                kind: "spline",
                curve: {
                  degree: 3,
                  knots: [0, 0, 0, 0, 1, 1, 1, 1],
                  controlPoints: points.map((p) => ({ ...p, z: 0 })),
                },
                from: 0,
                to: 1,
              },
              { kind: "line", start: points[3], end: points[0] },
            ],
          ],
        }
      }
    }
  })

export const regionEntity: fc.Arbitrary<RegionEntity> = fc
  .array(regionFace, { minLength: 1, maxLength: 2 })
  .map((faces) =>
    withId<RegionEntity>(
      { type: "region", layerId: DEFAULT_LAYER_ID, faces },
      "region"
    )
  )

/**
 * A primitive solid — a box, a wedge, a pyramid of 3 to 32 sides, a
 * cylinder or a cone, maybe with a top, maybe elliptical, a sphere, a torus
 * of any kind —, any size, anywhere, its base facing any way and turned any
 * way in it.
 */
export const solidEntity: fc.Arbitrary<Solid3dEntity> = fc
  .tuple(
    point,
    coordinate,
    fc.double({ min: -Math.PI, max: Math.PI, noNaN: true }),
    fc.double({ min: -Math.PI / 2, max: Math.PI / 2, noNaN: true }),
    fc.double({ min: -Math.PI, max: Math.PI, noNaN: true }),
    positiveLength,
    positiveLength,
    positiveLength,
    fc.constantFrom(
      "box",
      "wedge",
      "pyramid",
      "cylinder",
      "cone",
      "sphere",
      "torus"
    ),
    fc.integer({ min: 3, max: 32 }),
    fc.double({ min: 0, max: 2, noNaN: true }),
    fc.boolean()
  )
  .map(
    ([
      at,
      z,
      azimuth,
      tilt,
      turn,
      length,
      width,
      height,
      kind,
      sides,
      top,
      inscribed,
    ]) => {
      const normal = {
        x: Math.cos(tilt) * Math.cos(azimuth),
        y: Math.cos(tilt) * Math.sin(azimuth),
        z: Math.sin(tilt),
      }
      const axes = arbitraryAxis(normal)!
      const frame = {
        position: { ...at, z },
        xAxis: add3(
          scale3(axes.x, Math.cos(turn)),
          scale3(axes.y, Math.sin(turn))
        ),
        normal: axes.z,
      }
      // Half the time a point, else a top up to twice the base.
      const topRadius = top < 1 ? 0 : (top - 1) * 2 * length
      let primitive: SolidPrimitive
      if (kind === "pyramid") {
        primitive = {
          kind,
          ...frame,
          sides,
          radius: length,
          topRadius,
          height,
          inscribed,
        }
      } else if (kind === "sphere") {
        primitive = { kind, ...frame, radius: length }
      } else if (kind === "torus") {
        // A doughnut, or round a ring narrower than its tube (an apple), or
        // negative and narrower still (a lemon): `top` picks which.
        const narrower = length * (0.05 + 1.8 * ((top - 1) % 0.5))
        const radius =
          top < 1 ? length + width : top < 1.5 ? narrower : -narrower
        primitive = { kind, ...frame, radius, tubeRadius: length }
      } else if (kind === "cylinder" || kind === "cone") {
        // An elliptical base half the time, its width across.
        const round = {
          ...frame,
          radius: length,
          ...(inscribed ? { radiusY: width } : {}),
          height,
        }
        primitive =
          kind === "cylinder"
            ? { kind, ...round }
            : { kind, ...round, topRadius }
      } else {
        primitive = { kind, ...frame, length, width, height }
      }
      return createSolid(primitive, DEFAULT_LAYER_ID, "solid")
    }
  )

/** Where and how a swept solid was made: its profile and what it was swept by. */
export interface Sweep {
  readonly profile: PlanarProfile
  readonly kind: "extrude" | "slant" | "revolve"
  /** The extrusion's offset; the axis' point, direction and side for a revolution. */
  readonly offset: Vec3
  readonly taper: number
  readonly origin: Vec3
  readonly axis: Vec3
  readonly start: number
  readonly angle: number
  readonly brep: Brep
}

/**
 * A region face swept into a solid, its plane facing any way anywhere:
 * extruded along its normal (a polygon's or a circle's maybe tapered, either
 * way), slanted along any direction off its plane, or turned any part of a
 * turn, forwards or back, round an axis in its plane clear of it.
 */
export const sweep: fc.Arbitrary<Sweep> = fc
  .tuple(
    regionFace,
    point,
    coordinate,
    fc.double({ min: -Math.PI, max: Math.PI, noNaN: true }),
    fc.double({ min: -Math.PI / 2, max: Math.PI / 2, noNaN: true }),
    fc.constantFrom("extrude", "slant", "revolve") as fc.Arbitrary<
      Sweep["kind"]
    >,
    positiveLength,
    fc.double({ min: -1.2, max: 1.2, noNaN: true }),
    fc.double({ min: 0, max: Math.PI, noNaN: true }),
    fc.double({ min: 0.01, max: 2, noNaN: true }),
    fc.double({ min: -2 * Math.PI, max: 2 * Math.PI, noNaN: true }),
    fc.boolean()
  )
  .map(
    ([
      face,
      at,
      z,
      azimuth,
      tilt,
      kind,
      height,
      lean,
      heading,
      gap,
      angle,
      whole,
    ]): Sweep => {
      const normal = {
        x: Math.cos(tilt) * Math.cos(azimuth),
        y: Math.cos(tilt) * Math.sin(azimuth),
        z: Math.sin(tilt),
      }
      const axes = arbitraryAxis(normal)!
      const profile: PlanarProfile = { axes, elevation: z, faces: [face] }
      const shifted = {
        ...profile,
        faces: [
          {
            loops: face.loops.map((loop) =>
              loop.map((c) =>
                curveMapped(c, {
                  linear: { xx: 1, xy: 0, yx: 0, yy: 1 },
                  translation: { x: at.x, y: at.y },
                })
              )
            ),
          },
        ],
      }
      const none = {
        taper: 0,
        origin: { x: 0, y: 0, z: 0 },
        axis: normal,
        start: 0,
        angle: 0,
      }
      if (kind === "revolve") {
        const box = shifted.faces[0].loops
          .flat()
          .map(curveBox)
          .reduce((a, b) => ({
            min: {
              x: Math.min(a.min.x, b.min.x),
              y: Math.min(a.min.y, b.min.y),
            },
            max: {
              x: Math.max(a.max.x, b.max.x),
              y: Math.max(a.max.y, b.max.y),
            },
          }))
        const d = { x: Math.cos(heading), y: Math.sin(heading) }
        const across = { x: -d.y, y: d.x }
        const corners = [
          box.min,
          box.max,
          { x: box.min.x, y: box.max.y },
          { x: box.max.x, y: box.min.y },
        ]
        const reach = Math.max(
          ...corners.map((c) => c.x * across.x + c.y * across.y)
        )
        const size = Math.max(box.max.x - box.min.x, box.max.y - box.min.y)
        const on = reach + gap * size
        const origin = axesToWorld(profile.axes, {
          x: across.x * on,
          y: across.y * on,
          z: profile.elevation,
        })
        const axis = axesToWorld(profile.axes, { x: d.x, y: d.y, z: 0 })
        const out = revolveSide(shifted, origin, axis) as Vec3
        // Never a sliver: a turn of 3° at least, either way.
        const turn = whole
          ? 2 * Math.PI
          : (angle < 0 ? -1 : 1) * Math.max(0.05, Math.abs(angle))
        return {
          ...none,
          profile: shifted,
          kind,
          offset: { x: 0, y: 0, z: 0 },
          origin,
          axis,
          start: lean,
          angle: turn,
          brep: revolutionBrep(shifted, origin, axis, out, lean, turn),
        }
      }
      const up = scale3(normal, height * (lean < 0 ? -1 : 1))
      if (kind === "slant") {
        const offset = add3(up, scale3(axes.x, lean * height))
        return {
          ...none,
          profile: shifted,
          kind,
          offset,
          brep: extrusionBrep(shifted, offset)!,
        }
      }
      // A taper a third of the time, from 0.3 rad down until the profile takes it.
      let taper = Math.abs(lean) > 0.8 ? 0.3 * Math.sign(lean) : 0
      let brep = extrusionBrep(shifted, up, taper)
      while (!brep) {
        taper /= 2
        if (Math.abs(taper) < 1e-3) taper = 0
        brep = extrusionBrep(shifted, up, taper)
      }
      return { ...none, profile: shifted, kind, offset: up, taper, brep }
    }
  )

/** A swept solid as an object of the drawing. */
export const sweptSolidEntity: fc.Arbitrary<Solid3dEntity> = sweep.map(
  ({ brep }) =>
    withId<Solid3dEntity>(
      { type: "solid3d", layerId: DEFAULT_LAYER_ID, brep },
      "solid"
    )
)

export const entity: fc.Arbitrary<Entity> = fc
  .tuple(
    fc.oneof(
      lineEntity,
      circleEntity,
      arcEntity,
      ellipseEntity,
      splineEntity,
      polylineEntity,
      polyline3dEntity,
      textEntity,
      mtextEntity,
      attdefEntity,
      dimensionEntity,
      hatchEntity,
      insertEntity,
      regionEntity,
      solidEntity,
      sweptSolidEntity,
      pointEntity,
      solid2dEntity,
      leaderEntity,
      face3dEntity,
      wipeoutEntity,
      imageEntity,
      tableEntity,
      mleaderEntity,
      xlineEntity,
      rayEntity,
      polygonMeshEntity
    ),
    zValue,
    zValue,
    zValue,
    fc.oneof(
      { weight: 3, arbitrary: fc.constant(null) },
      {
        weight: 1,
        arbitrary: fc
          .tuple(
            fc.double({ min: -Math.PI, max: Math.PI, noNaN: true }),
            fc.double({ min: -Math.PI / 2, max: Math.PI / 2, noNaN: true })
          )
          .map(([azimuth, tilt]) => ({
            x: Math.cos(tilt) * Math.cos(azimuth),
            y: Math.cos(tilt) * Math.sin(azimuth),
            z: Math.sin(tilt),
          })),
      }
    ),
    // An object's own linetype scale, which every copy carries.
    fc.constantFrom(1, 1, 0.5, 2.5)
  )
  .map(([shape, elevation, deltaZ, thickness, normal, linetypeScale]) => {
    const flat = withLinetypeScale(shape, linetypeScale)
    // Every transform has to carry the Z fields and the normal, which
    // TypeScript cannot check on optional ones; a flat drawing alone would
    // never notice one dropped. A 3D polyline or a solid has none: its
    // vertices hold Z.
    if (
      flat.type === "polyline3d" ||
      flat.type === "face3d" ||
      flat.type === "polygonMesh" ||
      flat.type === "solid3d"
    ) {
      return flat
    }
    let placed: Entity = withElevation(flat, elevation)
    // An XLINE's or a RAY's points are the WCS's, its rise in its direction.
    if (placed.type === "xline" || placed.type === "ray") return placed
    if (placed.type === "line") placed = withDeltaZ(placed, deltaZ)
    if (hasThickness(placed)) placed = withThickness(placed, thickness)
    if (normal) placed = withNormal(placed, normal)
    return placed
  })

/** A whole drawing, with ids made unique so it can populate a document. */
export const drawingSnapshot: fc.Arbitrary<DrawingSnapshot> = fc
  .tuple(
    fc.array(entity, { maxLength: 12 }),
    fc.constantFrom(...Object.values(LengthUnit)),
    fc.integer({ min: 0, max: 8 }),
    fc.constantFrom(COLOR_BYLAYER, "#ff0000", "#1a2b3c"),
    fc.constantFrom(LINETYPE_BYLAYER, ...LINETYPES.map((l) => l.name)),
    fc.constantFrom<number | typeof LINEWEIGHT_BYLAYER>(
      LINEWEIGHT_BYLAYER,
      ...LINEWEIGHTS
    )
  )
  .map(
    ([
      entities,
      unit,
      precision,
      currentColor,
      currentLinetype,
      currentLineweight,
    ]) =>
      snapshotOf(
        entities.map((item, index) => ({ ...item, id: `e${index}` })),
        {
          settings: {
            ...DEFAULT_DOCUMENT_SETTINGS,
            unit,
            precision,
            currentColor,
            currentLinetype,
            currentLineweight,
          },
          // The block every generated reference points at: a reader drops a
          // reference whose definition the file does not carry.
          blocks: [
            createBlockDefinition("BLOCK", { x: 0, y: 0 }, [
              {
                id: "b0",
                type: "line",
                layerId: DEFAULT_LAYER_ID,
                start: { x: 0, y: 0 },
                end: { x: 10, y: 0 },
              },
            ]),
          ],
        }
      )
  )

/** How deep the solid runs along `d`: its box's depth turned so `d` is Z. */
function depthAlong(brep: Brep, d: Vec3): number {
  const axes = arbitraryAxis(d)!
  const into = (p: Vec3) => ({
    x: dot3(p, axes.x),
    y: dot3(p, axes.y),
    z: dot3(p, axes.z),
  })
  const box = brepBox(brepMapped(brep, into, into, false))!
  return box.max.z - box.min.z
}

/**
 * A solid a boolean can take: a primitive or a sweep, never a sliver —
 * thinner than a fiftieth of its length one way, or an elliptical round side
 * flatter than 1 : 10 —, finer than the model's tolerance tells apart.
 */
const boolSolid = fc
  .oneof(
    solidEntity.map((s) => ({
      brep: s.brep,
      kind: s.primitive?.kind ?? "solid",
      sweep: null as Sweep | null,
    })),
    sweep.map((s) => ({ brep: s.brep, kind: s.kind, sweep: s }))
  )
  .filter(({ brep }) => {
    // No sliver: a solid thinner than a fiftieth of its length one way is
    // finer than a boolean at the model's tolerance tells apart.
    const box = brepBox(brep)!
    const d = [
      box.max.x - box.min.x,
      box.max.y - box.min.y,
      box.max.z - box.min.z,
    ].sort((p, q) => p - q)
    const flat = brep.faces.some(
      (f) =>
        (f.surface.kind === "cylinder" || f.surface.kind === "cone") &&
        (f.surface.ratio < 0.1 || f.surface.ratio > 10)
    )
    if (flat || d[0] < d[2] / 50 || d[0] < 0.5) return false
    // Thin along its own axes too, which the world's box misses when they
    // lie aslant: a cone 446 wide and 0.03 high lying on its side read 892
    // by 192 by 892 there (any solid cut by any plane, seed 3085). Each way
    // once, a box's six faces three.
    const own: Vec3[] = []
    for (const { surface: s } of brep.faces) {
      const n =
        s.kind === "plane"
          ? s.normal
          : s.kind === "extrusion"
            ? s.direction
            : s.kind === "sweep" || s.kind === "pathLoft"
              ? railTangent(s.motion.rail, s.motion.range[0])
              : s.kind === "nurbs"
                ? { x: 0, y: 0, z: 1 }
                : s.axis
      if (own.every((m) => Math.abs(dot3(m, n)) < 1 - 1e-9)) own.push(n)
    }
    return own.every((n) => {
      const depth = depthAlong(brep, n)
      return depth >= d[2] / 50 && depth >= 0.5
    })
  })

/**
 * A solid and a plane through it (SLICE's, SECTION's): through a point of
 * its box, never along the world's axes, where a plane that holds a face
 * leaves no edge a cut can sort. A torus or a turned profile meets a plane in
 * closed form only square to its axis or along it: there the plane is square.
 */
export const solidCut: fc.Arbitrary<{
  brep: Brep
  origin: Vec3
  normal: Vec3
  kind: string
}> = fc
  .tuple(
    boolSolid,
    fc.tuple(
      fc.double({ min: -0.4, max: 0.4, noNaN: true }),
      fc.double({ min: -0.4, max: 0.4, noNaN: true }),
      fc.double({ min: -0.4, max: 0.4, noNaN: true })
    ),
    fc.double({ min: -Math.PI, max: Math.PI, noNaN: true }),
    fc.double({ min: -Math.PI / 2, max: Math.PI / 2, noNaN: true })
  )
  .map(([solid, shift, azimuth, tilt]) => {
    const box = brepBox(solid.brep)!
    const center = scale3(add3(box.min, box.max), 0.5)
    const size = sub3(box.max, box.min)
    const origin = add3(center, {
      x: shift[0] * size.x,
      y: shift[1] * size.y,
      z: shift[2] * size.z,
    })
    const turned = solid.brep.faces
      .map((f) => f.surface)
      .find((f) => f.kind === "torus" || f.kind === "revolution")
    const t = tilt * 0.8 + 0.21
    const normal =
      turned && "axis" in turned
        ? turned.axis
        : {
            x: Math.cos(t) * Math.cos(azimuth + 0.37),
            y: Math.cos(t) * Math.sin(azimuth + 0.37),
            z: Math.sin(t),
          }
    return { brep: solid.brep, origin, normal, kind: solid.kind }
  })

/**
 * Two solids to combine, in the meetings the kernel has closed forms for
 * (`geometry/intersections.ts`): a primitive or an extruded sweep and a box
 * turned any way across it; a revolved sweep and a cylinder on its axis; two
 * spheres. The box and the spheres are sized and placed to overlap the
 * first solid somewhere. Neither is a sliver: thinner than a fiftieth of its
 * length, or an elliptical round side flatter than 1 : 10.
 */
export const solidPair: fc.Arbitrary<{ a: Brep; b: Brep; kind: string }> = fc
  .tuple(
    boolSolid,
    fc.tuple(
      fc.double({ min: -0.6, max: 0.6, noNaN: true }),
      fc.double({ min: -0.6, max: 0.6, noNaN: true }),
      fc.double({ min: -0.6, max: 0.6, noNaN: true })
    ),
    fc.tuple(
      fc.double({ min: 0.3, max: 1.5, noNaN: true }),
      fc.double({ min: 0.3, max: 1.5, noNaN: true }),
      fc.double({ min: 0.3, max: 1.5, noNaN: true })
    ),
    fc.double({ min: -Math.PI, max: Math.PI, noNaN: true }),
    fc.double({ min: -Math.PI / 2, max: Math.PI / 2, noNaN: true }),
    fc.double({ min: -Math.PI, max: Math.PI, noNaN: true }),
    fc.boolean()
  )
  .map(([first, shift, sizes, azimuth, tilt, turn, sphere]) => {
    const box = brepBox(first.brep)!
    const center = scale3(add3(box.min, box.max), 0.5)
    const extent = Math.max(
      box.max.x - box.min.x,
      box.max.y - box.min.y,
      box.max.z - box.min.z
    )
    const at = add3(center, {
      x: shift[0] * extent,
      y: shift[1] * extent,
      z: shift[2] * extent,
    })
    if (first.sweep?.kind === "revolve") {
      // A cylinder on the turn's axis, as wide as a share of the solid.
      const s = first.sweep
      const axes = arbitraryAxis(s.axis)!
      const reach = extent * (1 + sizes[0])
      const b = roundBrep(
        add3(s.origin, scale3(s.axis, -reach + shift[0] * extent)),
        axes.z,
        axes.x,
        extent * sizes[1] * 0.5,
        extent * sizes[1] * 0.5,
        2 * reach,
        1
      )
      return { a: first.brep, b, kind: "revolve/cylinder" }
    }
    if (sphere && first.kind === "sphere") {
      return {
        a: first.brep,
        b: sphereBrep(
          at,
          { x: 0, y: 0, z: 1 },
          { x: 1, y: 0, z: 0 },
          extent * sizes[0] * 0.5
        ),
        kind: "spheres",
      }
    }
    // Never along the world's axes, where the solids often are: within the
    // tolerance of their faces but not on them is no case a boolean can sort.
    const t = tilt * 0.8 + 0.21
    const normal = {
      x: Math.cos(t) * Math.cos(azimuth + 0.37),
      y: Math.cos(t) * Math.sin(azimuth + 0.37),
      z: Math.sin(t),
    }
    const axes = arbitraryAxis(normal)!
    const turned = turn + 0.53
    const u = add3(
      scale3(axes.x, Math.cos(turned)),
      scale3(axes.y, Math.sin(turned))
    )
    const v = add3(
      scale3(axes.x, -Math.sin(turned)),
      scale3(axes.y, Math.cos(turned))
    )
    const w = axes.z
    const du = scale3(u, extent * sizes[0])
    const dv = scale3(v, extent * sizes[1])
    const dw = scale3(w, extent * sizes[2])
    const corner = sub3(at, scale3(add3(add3(du, dv), dw), 0.5))
    return {
      a: first.brep,
      b: boxBrep(corner, du, dv, dw),
      kind: `${first.kind}/box`,
    }
  })
