import { dimVariables } from "../../domain/dimStyles"
import { regionArea, regionPerimeter } from "../../domain/regions"
import { primitiveInUcs } from "../../domain/solids"
import { brepBox, brepMapped } from "../../geometry/solids"
import { curveBox, curveTessellation } from "../../geometry/planarCurves"
import { Vec2, V } from "../../geometry/Vec2"
import { Vec3, add3, cross3, length3, sub3 } from "../../geometry/Vec3"
import { arbitraryAxis, axesToWorld } from "../../geometry/ocs"
import { bulgeToArc, normalizeDegrees } from "../../geometry/primitives"
import { periodicLoop } from "../../geometry/nurbs"
import type {
  ArcEntity,
  AttributeDefinitionEntity,
  BlockAttribute,
  BlockDefinition,
  CircleEntity,
  DimensionEntity,
  EllipseEntity,
  Entity,
  HatchEntity,
  RegionEntity,
  Solid3dEntity,
  SolidSweep,
  InsertEntity,
  LineEntity,
  Solid2dEntity,
  Face3dEntity,
  PolygonMeshEntity,
  PointEntity,
  WipeoutEntity,
  ImageEntity,
  TableEntity,
  MLeaderEntity,
  LeaderEntity,
  MTextEntity,
  Polyline3dEntity,
  PolylineEntity,
  SplineEntity,
  TextEntity,
  TextJustify,
} from "../../domain/entityTypes"
import {
  entitiesBounds,
  imageCorners,
  imageScale,
  leaderHorizontal,
  InfiniteLineEntity,
  infiniteBase,
  infiniteDirection,
} from "../../domain/entities"
import { entityAxes, entityPointToWorld } from "../../domain/elevation"
import {
  ellipseEndPoint,
  ellipseMinorAxis,
  ellipseSemiMajor,
  ellipseSemiMinor,
  ellipseStartPoint,
  ellipseSweepParams,
  isFullEllipse,
} from "../../domain/ellipses"
import { objectArea } from "../../domain/objectArea"
import {
  polylineBulge,
  polylineConstantWidth,
  polylineLength,
  polylineWidth,
} from "../../domain/polylines"
import { polyline3dCurve, polylineCurve } from "../../domain/polylineFits"
import { polygonMeshGrid } from "../../domain/polygonMeshes"
import { polyline3dLength } from "../../domain/polylines3d"
import {
  drawsPeriodic,
  isLevelSpline,
  splineCurve,
  splineDataPoints,
  splineLength,
  splinePolyline,
} from "../../domain/splines"
import { dimensionGeometry } from "../../domain/dimensions"
import {
  arraySourceSize,
  pathDivideStep,
  polarAngleBetween,
} from "../../domain/arrays"
import { formatAngle, formatLength } from "../../domain/units"
import {
  WORLD_UCS,
  worldDirectionToUcs,
  worldPointToUcs,
} from "../../domain/ucs"
import type { MessageId } from "../EngineText"
import type { MessageValues } from "../../i18n/types"
import { colorWord } from "./ColorTool"
import type { ToolContext } from "./Tool"

/**
 * LIST's report of one object, line by line as AutoCAD 2027's console writes
 * it (probes inquiry/p400–p446): each line a catalog message holding its own
 * columns, the values padded here as the console's printf widths pad them —
 * `%9` a length at LUPREC, `%6` an angle at AUPREC, `%-9` the left-aligned
 * coordinates of an ellipse or a spline. Every point and direction is in the
 * current UCS.
 */
export function listReport(entity: Entity, ctx: ToolContext): string[] {
  return new Report(ctx).of(entity)
}

/** A preselection lists newest first, as the console lists `ssget "_X"`'s set (p421). */
export function newestFirst(
  ids: readonly string[],
  ctx: ToolContext
): string[] {
  const order = new Map(
    ctx.document.getEntities().map((entity, index) => [entity.id, index])
  )
  return [...ids].sort((a, b) => (order.get(b) ?? 0) - (order.get(a) ?? 0))
}

type ObjectName =
  | "line"
  | "point"
  | "xline"
  | "ray"
  | "circle"
  | "arc"
  | "ellipse"
  | "spline"
  | "lwpolyline"
  | "polyline"
  | "vertex"
  | "endSequence"
  | "text"
  | "mtext"
  | "attdef"
  | "attribute"
  | "dimension"
  | "hatch"
  | "insert"
  | "array"
  | "region"
  | "solid3d"
  | "solid2d"
  | "leader"
  | "face3d"
  | "wipeout"
  | "image"
  | "table"
  | "mleader"

/** What the header line reads an object's appearance from. */
interface Wearing {
  readonly layerId: string
  readonly color?: string
  readonly linetype?: string
  readonly lineweight?: number
  readonly linetypeScale?: number
  readonly thickness?: number
}

const UP: Vec3 = { x: 0, y: 0, z: 1 }
const TILT = 1e-10

/** The words of TEXT's justification as LIST names the point (acdb 6492–6506). */
const JUSTIFY_POINT: Record<TextJustify, string> = {
  left: "start",
  center: "center",
  right: "end",
  middle: "mid",
  tl: "topLeft",
  tc: "topCenter",
  tr: "topRight",
  ml: "midLeft",
  mc: "mid",
  mr: "midRight",
  bl: "bottomLeft",
  bc: "bottomCenter",
  br: "bottomRight",
}

class Report {
  private readonly lines: string[] = []
  private readonly settings

  constructor(private readonly ctx: ToolContext) {
    this.settings = ctx.document.getSettings()
  }

  of(entity: Entity): string[] {
    switch (entity.type) {
      case "line":
        this.line(entity)
        break
      case "point":
        this.point(entity)
        break
      case "circle":
        this.circle(entity)
        break
      case "arc":
        this.arc(entity)
        break
      case "ellipse":
        this.ellipse(entity)
        break
      case "spline":
        this.spline(entity)
        break
      case "polyline":
        if (entity.fit) this.heavyPolyline(entity)
        else this.lwpolyline(entity)
        break
      case "polyline3d":
        this.polyline3d(entity)
        break
      case "text":
        this.text(entity)
        break
      case "mtext":
        this.mtext(entity)
        break
      case "attdef":
        this.attdef(entity)
        break
      case "dimension":
        this.dimension(entity)
        break
      case "hatch":
        this.hatch(entity)
        break
      case "insert":
        if (entity.array) this.array(entity)
        else this.insert(entity)
        break
      case "region":
        this.region(entity)
        break
      case "solid3d":
        this.solid(entity)
        break
      case "solid2d":
        this.solid2d(entity)
        break
      case "face3d":
        this.face3d(entity)
        break
      case "wipeout":
        this.wipeout(entity)
        break
      case "image":
        this.image(entity)
        break
      case "table":
        this.table(entity)
        break
      case "mleader":
        this.mleader(entity)
        break
      case "leader":
        this.leader(entity)
        break
      case "xline":
      case "ray":
        this.infinite(entity)
        break
      case "polygonMesh":
        this.polygonMesh(entity)
        break
    }
    return this.lines
  }

  private say(id: MessageId, values?: MessageValues): void {
    // The console drops a line's trailing spaces (`%-9` fields, an empty prompt).
    this.lines.push(
      this.ctx.text
        .message(id, values)
        .split("\n")
        .map((line) => line.trimEnd())
        .join("\n")
    )
  }

  private length(value: number): string {
    return formatLength(value, this.settings)
  }

  /** `%9.16q0`: a length at LUPREC, right-aligned in nine. */
  private n9(value: number): string {
    return this.length(value).padStart(9)
  }

  private angle(degrees: number): string {
    return formatAngle(normalizeDegrees(degrees), this.settings)
  }

  /** `%6.20q2`: an angle at AUPREC, right-aligned in six. */
  private a6(degrees: number): string {
    return this.angle(degrees).padStart(6)
  }

  /** An angle that may be a whole turn, which a fill angle of 360 is (p419). */
  private whole9(degrees: number): string {
    return formatAngle(degrees, this.settings).padStart(9)
  }

  private a9(degrees: number): string {
    return this.angle(degrees).padStart(9)
  }

  private xyz(point: Vec3): MessageValues {
    return { x: this.n9(point.x), y: this.n9(point.y), z: this.n9(point.z) }
  }

  /** `X = %-9.16q0, Y = …`: the ellipse's and the spline's coordinates. */
  private leftXyz(point: Vec3): MessageValues {
    const left = (value: number) => this.length(value).padEnd(9)
    return { x: left(point.x), y: left(point.y), z: left(point.z) }
  }

  private ucsPoint(point: Vec3): Vec3 {
    return worldPointToUcs(this.settings.ucs, point)
  }

  /** A point of the object, as it stores its points, in the UCS. */
  private at(entity: Entity, point: Vec2): Vec3 {
    return this.ucsPoint(entityPointToWorld(entity, point))
  }

  /** A direction of the object's plane, in the UCS. */
  private direction(entity: Entity, v: Vec2): Vec3 {
    return worldDirectionToUcs(
      this.settings.ucs,
      entity.normal ? axesToWorld(entityAxes(entity), v) : { ...v, z: 0 }
    )
  }

  /** An angle of the object's plane, as the UCS's XY plane reads it. */
  private ucsAngle(entity: Entity, radians: number): number {
    const d = this.direction(entity, {
      x: Math.cos(radians),
      y: Math.sin(radians),
    })
    return (Math.atan2(d.y, d.x) * 180) / Math.PI
  }

  /** The object's normal in the UCS, when it is not the UCS's Z. */
  private extrusion(entity: Entity): Vec3 | null {
    const normal = worldDirectionToUcs(this.settings.ucs, entity.normal ?? UP)
    const tilted =
      Math.abs(normal.x) > TILT || Math.abs(normal.y) > TILT || normal.z < 0
    return tilted ? normal : null
  }

  /**
   * WHY a key per kind: French words a POLYLINE's line `par rapport au SCU`
   * (list/p121) and Hungarian an LWPOLYLINE's `Kihúzási irány` (inquiry/p436)
   * where every other type's reads as the rest's.
   */
  private sayExtrusion(entity: Entity, id: MessageId = "listExtrusion"): void {
    const normal = this.extrusion(entity)
    if (normal) this.say(id, this.xyz(normal))
  }

  /**
   * The lines every object opens with: its type and layer, the space, the
   * colour and linetype when either is not ByLayer, the lineweight, its own
   * linetype scale and the thickness when set. The scale at column 0, as each
   * console writes it, on every VERTEX and END SEQUENCE too (list/p100,
   * p123); no END SEQUENCE writes the thickness (p109, p123).
   *
   * WHY no `Handle = 2d7` line: the model has no handles (an object's id is
   * no hex number, nor one a VERTEX or an ATTRIBUTE has), and a made-up one
   * would read as AutoCAD's.
   */
  private header(name: ObjectName, wearing: Wearing): void {
    const layer = this.ctx.document.getLayer(wearing.layerId)
    this.say("listObject", {
      name: this.ctx.text.message("listObjectName", { name }).padEnd(8),
      layer: layer?.name ?? wearing.layerId,
    })
    this.say("listSpace")
    if (wearing.color !== undefined || wearing.linetype !== undefined) {
      const byLayer = this.ctx.text
        .commandKeyword("COLOR", "BYLAYER")
        .toUpperCase()
      this.say("listColor", {
        color:
          wearing.color === undefined
            ? byLayer
            : colorWord(wearing.color, this.ctx),
        linetype:
          wearing.linetype === undefined
            ? byLayer
            : linetypeName(wearing.linetype),
      })
    }
    if (wearing.lineweight !== undefined) {
      this.say("listLineweight", {
        lineweight: wearing.lineweight.toFixed(2),
      })
    }
    const scale = wearing.linetypeScale
    if (scale !== undefined && scale !== 1) {
      this.say("listLinetypeScale", { scale: this.n9(scale) })
    }
    if (wearing.thickness && name !== "endSequence") {
      this.say("listThickness", { thickness: this.n9(wearing.thickness) })
    }
  }

  /**
   * Its base point and unit direction in the UCS, the direction's angle in
   * the XY plane, and from it where it rises, as each console writes them
   * (xline/i10: `angle in XY plane =        33`, the angle at AUPREC
   * right-aligned in ten).
   */
  private infinite(entity: InfiniteLineEntity): void {
    this.header(entity.type, entity)
    this.say("listBasePoint", this.xyz(this.ucsPoint(infiniteBase(entity))))
    const d = worldDirectionToUcs(this.settings.ucs, infiniteDirection(entity))
    this.say("listUnitDirection", this.xyz(d))
    const inPlane = Math.hypot(d.x, d.y)
    this.say("listAngleInXy", {
      angle: this.angle((Math.atan2(d.y, d.x) * 180) / Math.PI).padStart(10),
    })
    if (Math.abs(d.z) > 1e-12) {
      this.say("listAngleFromXy", {
        angle: this.angle((Math.atan2(d.z, inPlane) * 180) / Math.PI).padStart(
          10
        ),
      })
    }
  }

  /**
   * Its point in the UCS, and its normal off the UCS's plane (list/p101,
   * p122). Its own line, not a VERTEX's: French, Russian and Polish word
   * them apart (`au point`, `в точке.`, `od punktu`).
   */
  private point(point: PointEntity): void {
    this.header("point", point)
    this.say("listPointAt", this.xyz(this.at(point, point.position)))
    this.sayExtrusion(point)
  }

  /** Its corners in the order picked, the console's words (solid2d/p07, p21). */
  private solid2d(solid: Solid2dEntity): void {
    this.header("solid2d", solid)
    const [a, b, c, d] = solid.corners.map((p) => this.at(solid, p))
    this.say("listSolidFrom", this.xyz(a))
    this.say("listSolidAnd", this.xyz(b))
    this.say("listSolidTo", this.xyz(c))
    this.say("listSolidAnd", this.xyz(d))
    this.sayExtrusion(solid)
  }

  /**
   * As each console lists it (wipeout/w03, w12): its vertices in the UCS,
   * counted, the closing one not repeated.
   */
  private wipeout(wipeout: WipeoutEntity): void {
    this.header("wipeout", wipeout)
    this.say("listWipeoutPoints", { count: wipeout.vertices.length })
    for (const vertex of wipeout.vertices) {
      this.say("listWipeoutPoint", this.xyz(this.at(wipeout, vertex)))
    }
  }

  /**
   * As each console lists it (mleader/m10, m12, m14): its path, content and
   * dogleg (291: Landing), each leader line numbered with its vertices and
   * its branch's landing, its style. Annotative is not modelled: NO.
   */
  private mleader(mleader: MLeaderEntity): void {
    this.header("mleader", mleader)
    this.say("listMLeaderType", { type: mleader.path })
    this.say("listMLeaderContent", {
      content: mleader.content?.kind ?? "none",
    })
    this.say("listMLeaderLanding", { on: String(mleader.dogleg) })
    let number = 0
    for (const branch of mleader.branches) {
      for (const line of branch.lines) {
        this.say("listMLeaderNumber", { number: number++ })
        for (const vertex of [...line, branch.landing]) {
          this.say("listMLeaderVertex", this.xyz(this.at(mleader, vertex)))
        }
      }
    }
    this.say("listMLeaderStyle", { name: mleader.style.name })
    this.say("listMLeaderAnnotative")
  }

  /**
   * As each console lists it (table/t08): its corner in the UCS, normal and
   * direction in the WCS, each number `%f`, whatever LUPREC, its columns,
   * rows and style.
   */
  private table(table: TableEntity): void {
    this.header("table", table)
    const f = (point: Vec3): MessageValues => ({
      x: point.x.toFixed(6),
      y: point.y.toFixed(6),
      z: point.z.toFixed(6),
    })
    const along = { ...table.direction, z: 0 }
    // Its position in the UCS, its normal and direction in the WCS
    // (list/p219).
    this.say(
      "listTablePosition",
      f(this.ucsPoint(entityPointToWorld(table, table.position)))
    )
    // The frame's normal and direction back in the WCS, whatever the UCS.
    this.say("listTableNormal", f(this.storedNormal(table)))
    this.say(
      "listTableDirection",
      f(
        this.toWcs(table.normal ? axesToWorld(entityAxes(table), along) : along)
      )
    )
    this.say("listTableColumns", { count: table.columnWidths.length })
    this.say("listTableRows", { count: table.rowHeights.length })
    this.say("listTableStyle", { name: table.style.name })
  }

  /**
   * As each console lists it (image/i07, i12, lr1, lr2): its name, its
   * insertion corner, its pixel's width in its image's pixel size, its turn
   * or, facing away (MIRROR), the extrusion in its place, its display, and
   * its frame's corners: an image AutoCAD cannot find lists its whole frame
   * whatever its clip (c1, c2).
   *
   * WHY Russian prints the scale where its console prints the frame's width
   * (`Масштаб: 42.3280`, i07): a translation takes English's arguments.
   */
  private image(image: ImageEntity): void {
    this.header("image", image)
    const display = image.display ?? 7
    const yes = (on: boolean) => (on ? "yes" : "no")
    this.say("listImageName", { name: image.image.name })
    this.say("listImageInsertion", this.xyz(this.at(image, image.position)))
    this.say("listImageScale", { scale: this.length(imageScale(image)) })
    const up = image.normal ?? UP
    const facing =
      image.u.x * image.v.y - image.u.y * image.v.x < 0
        ? { x: -up.x, y: -up.y, z: -up.z }
        : up
    const normal = worldDirectionToUcs(this.settings.ucs, facing)
    if (
      Math.abs(normal.x) > TILT ||
      Math.abs(normal.y) > TILT ||
      normal.z < 0
    ) {
      this.say("listImageExtrusion", this.xyz(normal))
    } else {
      const turn = this.ucsAngle(image, Math.atan2(image.u.y, image.u.x))
      this.say("listImageRotation", { angle: this.angle(turn) })
    }
    this.say("listImageBrightness", { value: String(image.brightness ?? 50) })
    this.say("listImageContrast", { value: String(image.contrast ?? 50) })
    this.say("listImageFade", { value: String(image.fade ?? 0) })
    this.say("listImageShown", { shown: yes((display & 1) !== 0) })
    this.say("listImageNonOrtho", { shown: yes((display & 2) !== 0) })
    this.say("listImageTransparency", { on: yes((display & 8) !== 0) })
    this.say("listImageClipping", { on: yes((display & 4) !== 0) })
    this.say("listImageClipType", {
      polygonal: yes(image.clip?.polygonal === true),
    })
    const corners = imageCorners(image)
    this.say("listWipeoutPoints", { count: corners.length })
    for (const corner of corners) {
      this.say("listImagePoint", this.xyz(this.at(image, corner)))
    }
  }

  /**
   * As each console lists it (face3d/f03): its four corners in the UCS, a
   * triangle's fourth its third, and nothing of its hidden edges.
   */
  private face3d(face: Face3dEntity): void {
    this.header("face3d", face)
    const [a, b, c, d] = face.corners.map((p) => this.ucsPoint(p))
    this.say("listFace3dFirst", this.xyz(a))
    this.say("listFace3dSecond", this.xyz(b))
    this.say("listFace3dThird", this.xyz(c))
    this.say("listFace3dFourth", this.xyz(d))
  }

  /**
   * As each console lists it (mesh/p01, p03, p13, p14, p23): a POLYLINE, its
   * size, a smoothed one's fitted size and which way it closes, then each
   * VERTEX in the UCS — a smoothed one's as the 3D polyline's are stored, its
   * first control vertex, the fitted mesh's, the other control vertices.
   */
  private polygonMesh(mesh: PolygonMeshEntity): void {
    this.header("polyline", mesh)
    const smooth = mesh.smooth
    this.say("listMeshState", {
      smoothed: smooth ? "yes" : "no",
      size: `${mesh.m}x${mesh.n}`,
      fit: smooth ? `${smooth.mDensity}x${smooth.nDensity}` : "",
      closed:
        mesh.closedM && mesh.closedN
          ? "both"
          : mesh.closedM
            ? "m"
            : mesh.closedN
              ? "n"
              : "none",
    })
    const vertex = (point: Vec3, mark: MessageId | null) => {
      this.header("vertex", mesh)
      this.say("listMeshVertex")
      this.say("listMeshPoint", this.xyz(this.ucsPoint(point)))
      if (mark) this.say(mark)
    }
    if (smooth) {
      vertex(mesh.vertices[0], "listVertexControl")
      for (const point of polygonMeshGrid(mesh).points) {
        vertex(point, "listVertexSplineFit")
      }
      for (const point of mesh.vertices.slice(1)) {
        vertex(point, "listVertexControl")
      }
    } else {
      for (const point of mesh.vertices) vertex(point, null)
    }
    this.header("endSequence", mesh)
  }

  /**
   * As each console lists it (leader/p10, p20): its plane, its horizontal
   * and vertices in the UCS, hook, arrowhead and path, its style. WHY no
   * `Associated to:   MTEXT    Handle = 2D8` line: it names the annotation by
   * its handle, which the model has none of (the header's reason).
   */
  private leader(leader: LeaderEntity): void {
    this.header("leader", leader)
    this.say("listDimensionAssociative")
    const normal = worldDirectionToUcs(this.settings.ucs, leader.normal ?? UP)
    this.say("listLeaderNormal", this.xyz(normal))
    this.say(
      "listLeaderHorizontal",
      this.xyz(this.direction(leader, leaderHorizontal(leader)))
    )
    for (const vertex of leader.vertices) {
      this.say("listLeaderVertex", this.xyz(this.at(leader, vertex)))
    }
    this.say("listLeaderHook", { on: leader.hook ? "yes" : "no" })
    this.say("listLeaderArrow", { on: leader.arrow ? "yes" : "no" })
    this.say("listLeaderPath", { spline: leader.spline ? "yes" : "no" })
    const style = this.ctx.document.getDimStyle(leader.styleId)
    this.say("listDimensionStyle", { style: style?.name ?? leader.styleId })
    this.say("listLeaderAnnotative")
  }

  private line(line: LineEntity): void {
    this.header("line", line)
    const z = line.elevation ?? 0
    const start = this.ucsPoint({ ...line.start, z })
    const end = this.ucsPoint({ ...line.end, z: z + (line.deltaZ ?? 0) })
    this.say("listLineFrom", this.xyz(start))
    this.say("listLineTo", this.xyz(end))
    this.sayExtrusion(line)
    const delta = sub3(end, start)
    const inPlane = Math.hypot(delta.x, delta.y)
    const rises = Math.abs(delta.z) > 1e-12
    this.say("listLineLength", {
      inUcs: rises ? "yes" : "no",
      length: this.n9(inPlane),
      angle: this.a6((Math.atan2(delta.y, delta.x) * 180) / Math.PI),
    })
    // A line that rises gives its length in space too (p401), one that
    // stays at its Z does not (p427).
    if (rises) {
      this.say("listLine3d", {
        length: this.n9(length3(delta)),
        angle: this.a6((Math.atan2(delta.z, inPlane) * 180) / Math.PI),
      })
    }
    this.say("listLineDelta", {
      x: this.n9(delta.x),
      y: this.n9(delta.y),
      z: this.n9(delta.z),
    })
  }

  private circle(circle: CircleEntity): void {
    this.header("circle", circle)
    this.say("listCenter", this.xyz(this.at(circle, circle.center)))
    this.say("listRadius", { radius: this.n9(circle.radius) })
    this.sayExtrusion(circle)
    this.say("listCircumference", {
      length: this.n9(2 * Math.PI * circle.radius),
    })
    // WHY a key of its own: Czech and Hungarian write a circle's area a
    // column or three left of a polyline's (inquiry/p439 against p430).
    this.say("listCircleArea", { area: this.n9(Math.PI * circle.radius ** 2) })
  }

  private arc(arc: ArcEntity): void {
    this.header("arc", arc)
    // WHY a key of its own: Russian words an ARC's `центр точка`, a CIRCLE's
    // `центральная точка` (inquiry/p436, p439).
    this.say("listArcCenter", this.xyz(this.at(arc, arc.center)))
    this.say("listRadius", { radius: this.n9(arc.radius) })
    let sweep = arc.endAngle - arc.startAngle
    while (sweep <= 0) sweep += 2 * Math.PI
    const length = this.n9(arc.radius * sweep)
    // An arc off the UCS's plane gives no angles in it, its sweep instead
    // (p436).
    if (this.extrusion(arc)) {
      this.sayExtrusion(arc)
      this.say("listLength", { length })
      this.say("listTotalAngle", { angle: this.a6((sweep * 180) / Math.PI) })
      return
    }
    this.say("listStartAngle", {
      angle: this.a6(this.ucsAngle(arc, arc.startAngle)),
    })
    this.say("listEndAngle", {
      angle: this.a6(this.ucsAngle(arc, arc.endAngle)),
    })
    this.say("listLength", { length })
  }

  private ellipse(ellipse: EllipseEntity): void {
    this.header("ellipse", ellipse)
    const measured = objectArea(ellipse)
    if (isFullEllipse(ellipse)) {
      // WHY a key of its own: Brazilian Portuguese ends an ellipse's word with
      // a full stop, `Área.`, a region's with a colon (p436, region/p13).
      this.say("listEllipseArea", { area: this.length(measured?.area ?? 0) })
      this.say("listCurveCircumference", {
        length: this.length(measured?.around ?? 0),
      })
    } else {
      this.say("listCurveLength", {
        length: this.length(measured?.around ?? 0),
      })
    }
    const vector = (v: Vec2) => this.leftXyz(this.direction(ellipse, v))
    this.say(
      "listEllipseCenter",
      this.leftXyz(this.at(ellipse, ellipse.center))
    )
    this.say("listEllipseMajor", vector(ellipse.majorAxis))
    this.say("listEllipseMinor", vector(ellipseMinorAxis(ellipse)))
    if (!isFullEllipse(ellipse)) {
      const { start, sweep } = ellipseSweepParams(ellipse)
      // ELLIPSE's angles, from the major axis to the point, not its parameters.
      const a = ellipseSemiMajor(ellipse)
      const b = ellipseSemiMinor(ellipse)
      const angleAt = (t: number) =>
        (Math.atan2(b * Math.sin(t), a * Math.cos(t)) * 180) / Math.PI
      this.say(
        "listEllipseStart",
        this.leftXyz(this.at(ellipse, ellipseStartPoint(ellipse)))
      )
      this.say(
        "listEllipseEnd",
        this.leftXyz(this.at(ellipse, ellipseEndPoint(ellipse)))
      )
      this.say("listEllipseStartAngle", { angle: this.angle(angleAt(start)) })
      this.say("listEllipseEndAngle", {
        angle: this.angle(angleAt(start + sweep)),
      })
    }
    this.say("listEllipseRatio", { ratio: this.length(ellipse.ratio) })
  }

  private spline(spline: SplineEntity): void {
    this.header("spline", spline)
    const planar = isLevelSpline(spline)
    const length = this.length(splineLength(spline))
    if (spline.closed) {
      // One that crosses itself gives no area (p429, p444), though AREA
      // measures its loops; one in no plane none either (unprobed).
      const measured = objectArea(spline)
      if (planar && measured && !crossesItself(spline)) {
        this.say("listCurveArea", { area: this.length(measured.area) })
      }
      this.say("listCurveCircumference", { length })
    } else {
      this.say("listCurveLength", { length })
    }
    const curve = splineCurve(spline)
    const periodic = drawsPeriodic(spline)
    // A periodic spline is held as one period's loop (spline/p311), which
    // the console lists (p406: three control points for three fit points).
    const held = periodic ? periodicLoop(curve) : curve
    const p = held.degree
    const knots = held.knots
    const [start, end] = periodic
      ? [knots[0], knots[knots.length - 1]]
      : [knots[p], knots[knots.length - 1 - p]]
    this.say("listSplineOrder", { order: p + 1 })
    this.say("listSplineProperties", {
      planar: planar ? "yes" : "no",
      rational: held.weights ? "yes" : "no",
      periodic: periodic ? "yes" : "no",
    })
    this.say("listSplineRange", { start: this.n9(start), end: this.n9(end) })
    this.say("listSplineControlCount", { count: held.controlPoints.length })
    const point = (p: Vec3) => this.leftXyz(this.at(spline, p))
    held.controlPoints.forEach((control, i) => {
      this.say(
        i === 0 ? "listSplineControlPoints" : "listPointMore",
        point(control)
      )
      if (held.weights) {
        this.say("listSplineWeight", { weight: this.n9(held.weights[i]) })
      }
    })
    if (spline.method !== "fit") return
    const fitPoints = splineDataPoints(spline)
    this.say("listSplineFitCount", { count: fitPoints.length })
    this.say("listSplineFitPoints")
    for (const fit of fitPoints) this.say("listPointMore", point(fit))
    // SPLINE's tolerance 0 is held as 1e-10 (p405), at LUPREC (p438).
    this.say("listSplineTolerance", {
      tolerance: `${(1).toFixed(this.settings.precision)}E-10`.padStart(9),
    })
    const tangent = (v: Vec3) =>
      this.leftXyz(
        worldDirectionToUcs(this.settings.ucs, this.toPlane(spline, v))
      )
    if (spline.startTangent) {
      this.say("listSplineStartTangent")
      this.say("listPointMore", tangent(spline.startTangent))
    }
    if (spline.endTangent) {
      this.say("listSplineEndTangent")
      this.say("listPointMore", tangent(spline.endTangent))
    }
  }

  private toPlane(entity: Entity, v: Vec3): Vec3 {
    return entity.normal ? axesToWorld(entityAxes(entity), v) : v
  }

  /**
   * A direction of the tool's frame in the WCS. LIST reads its objects in
   * the frame of the UCS's XY plane (`UcsFrame`), a rotation of the WCS whose
   * own axes `ucs.wcs` gives.
   */
  private toWcs(v: Vec3): Vec3 {
    return worldDirectionToUcs(this.settings.ucs.wcs ?? WORLD_UCS, v)
  }

  /** The object's normal as it stores it, in the WCS. */
  private storedNormal(entity: Entity): Vec3 {
    return this.toWcs(entity.normal ?? UP)
  }

  /**
   * An angle of the object's plane as it stores it: from the X axis of the
   * OCS of its normal in the WCS, whatever the UCS.
   */
  private storedAngle(entity: Entity, radians: number): number {
    const d = this.toWcs(
      this.toPlane(entity, { x: Math.cos(radians), y: Math.sin(radians), z: 0 })
    )
    const axes = arbitraryAxis(this.storedNormal(entity))
    if (!axes) return (radians * 180) / Math.PI
    const dot = (a: Vec3, b: Vec3) => a.x * b.x + a.y * b.y + a.z * b.z
    return (Math.atan2(dot(d, axes.y), dot(d, axes.x)) * 180) / Math.PI
  }

  private lwpolyline(poly: PolylineEntity): void {
    this.header("lwpolyline", poly)
    this.say("listLwState", { closed: poly.closed ? "yes" : "no" })
    if (poly.thickness) {
      this.say("listLwThickness", { thickness: this.n9(poly.thickness) })
    }
    const constant = polylineConstantWidth(poly)
    if (constant !== null) {
      this.say("listLwConstantWidth", { width: this.n9(constant) })
    }
    // WHY its normal as stored, in the WCS, under a line that says "relative
    // to UCS": each console writes it so, where a CIRCLE's and a POLYLINE's
    // are the UCS's (list/p115, p201, p208; p205, p121).
    if (this.extrusion(poly)) {
      this.say("listLwExtrusion", this.xyz(this.storedNormal(poly)))
    }
    const measured = objectArea(poly)
    // LWPOLYLINE's area, length and perimeter are written unpadded, three
    // spaces after the word (p438: `area   50.00`).
    this.say("listLwArea", { area: this.length(measured?.area ?? 0) })
    this.say(poly.closed ? "listLwPerimeter" : "listLwLength", {
      length: this.length(polylineLength(poly)),
    })
    const n = poly.vertices.length
    const segments = poly.closed ? n : n - 1
    poly.vertices.forEach((vertex, i) => {
      this.say("listLwPoint", this.xyz(this.at(poly, vertex)))
      if (i >= segments) return
      if (constant === null) {
        const [startWidth, endWidth] = polylineWidth(poly, i)
        this.say("listStartingWidth", { width: this.n9(startWidth) })
        this.say("listEndingWidth", { width: this.n9(endWidth) })
      }
      const bulge = polylineBulge(poly, i)
      if (bulge !== 0) {
        this.bulgeArc(poly, vertex, poly.vertices[(i + 1) % n], bulge, "lw")
      }
    })
  }

  /** A bulged segment's arc: LWPOLYLINE writes its angles in nine, a VERTEX in six. */
  private bulgeArc(
    poly: PolylineEntity,
    from: Vec2,
    to: Vec2,
    bulge: number,
    kind: "lw" | "vertex"
  ): void {
    const arc = bulgeToArc(from, to, bulge)
    // WHY an LWPOLYLINE's angles in its OCS, a VERTEX's in the UCS: each
    // console does so in a turned or tilted UCS (list/p115, p116; p120).
    const angle = (radians: number) =>
      kind === "lw"
        ? this.a9(this.storedAngle(poly, radians))
        : this.a6(this.ucsAngle(poly, radians))
    // WHY two sets of ids for English's one: French writes a VERTEX's
    // labels a column short of an LWPOLYLINE's, and its radius as a
    // circle's (inquiry/p430, p438).
    const lw = kind === "lw"
    this.say(lw ? "listBulge" : "listVertexBulge", { bulge: this.n9(bulge) })
    this.say(lw ? "listLwCenter" : "listVertexCenter", {
      ...this.xyz(this.at(poly, arc.center)),
    })
    this.say(lw ? "listLwRadius" : "listRadius", {
      radius: this.n9(arc.radius),
    })
    // A VERTEX off the UCS's plane gives its sweep, as an ARC there (p121).
    if (!lw && this.extrusion(poly)) {
      this.say("listVertexTotalAngle", {
        angle: this.a6((4 * Math.atan(Math.abs(bulge)) * 180) / Math.PI),
      })
      return
    }
    this.say(lw ? "listPolylineStartAngle" : "listVertexStartAngle", {
      angle: angle(arc.startAngle),
    })
    this.say(lw ? "listPolylineEndAngle" : "listVertexEndAngle", {
      angle: angle(arc.endAngle),
    })
  }

  /**
   * A fitted polyline, which AutoCAD keeps as a heavy POLYLINE (Decurve
   * makes it an LWPOLYLINE again, p409): its VERTEX entries and END SEQUENCE.
   */
  private heavyPolyline(poly: PolylineEntity): void {
    const fit = poly.fit
    if (!fit) return
    const curve = polylineCurve(poly)
    const spline = fit.kind !== "curve"
    this.header("polyline", poly)
    this.say("listPolylineState", {
      state: `${poly.closed ? "closed" : "open"}${spline ? "Spline" : ""}`,
    })
    // The header's widths are the first segment's (p430), worded as a
    // POLYLINE's, not an LWPOLYLINE's: French `Largeur de fin` (p430).
    const [startWidth, endWidth] = polylineWidth(poly, 0)
    this.say("listPolylineStartingWidth", { width: this.n9(startWidth) })
    this.say("listPolylineEndingWidth", { width: this.n9(endWidth) })
    this.sayExtrusion(poly, "listPolylineExtrusion")
    const measured = objectArea(poly)
    this.say("listArea", { area: this.n9(measured?.area ?? 0) })
    this.say(poly.closed ? "listPolylinePerimeter" : "listLength", {
      length: this.n9(measured?.around ?? 0),
    })
    const widthsOf = (shape: PolylineEntity, i: number) => {
      const segments = shape.closed
        ? shape.vertices.length
        : shape.vertices.length - 1
      // An open one's last vertex holds the last segment's ending width
      // (list/p111).
      return i < segments
        ? polylineWidth(shape, i)
        : ([
            polylineWidth(shape, segments - 1)[1],
            polylineWidth(shape, segments - 1)[1],
          ] as const)
    }
    const vertex = (
      shape: PolylineEntity,
      i: number,
      mark: MessageId | null,
      withArc: boolean
    ) => {
      this.header("vertex", poly)
      this.say("listVertexPoint", this.xyz(this.at(poly, shape.vertices[i])))
      // A VERTEX's ending width is French's `largeur de fin`, lower case
      // where the header's is not (p430).
      const [a, b] = widthsOf(shape, i)
      this.say("listPolylineStartingWidth", { width: this.n9(a) })
      this.say("listVertexEndingWidth", { width: this.n9(b) })
      if (mark) this.say(mark)
      const n = shape.vertices.length
      const bulge = polylineBulge(shape, i)
      if (withArc && bulge !== 0 && (shape.closed || i < n - 1)) {
        this.bulgeArc(
          poly,
          shape.vertices[i],
          shape.vertices[(i + 1) % n],
          bulge,
          "vertex"
        )
      }
    }
    if (fit.kind === "curve") {
      // Each segment's joint between its two arcs is a VERTEX of its own
      // (p409, p430).
      const frame = new Set<number>()
      let at = 0
      poly.vertices.forEach((_, i) => {
        frame.add(at)
        at += fit.arcs[i] ? 2 : 1
      })
      curve.vertices.forEach((_, i) =>
        vertex(curve, i, frame.has(i) ? null : "listVertexCurveFit", true)
      )
    } else {
      // The frame's first vertex, the curve's points, then the rest of the
      // frame (pedit/p177).
      vertex(poly, 0, "listVertexControl", false)
      curve.vertices.forEach((_, i) =>
        vertex(curve, i, "listVertexSplineFit", true)
      )
      for (let i = 1; i < poly.vertices.length; i++) {
        vertex(poly, i, "listVertexControl", false)
      }
    }
    this.header("endSequence", poly)
  }

  private polyline3d(poly: Polyline3dEntity): void {
    this.header("polyline", poly)
    this.say("listPolylineState", {
      state: `${poly.closed ? "closed" : "open"}${poly.fit ? "Spline" : ""}Space`,
    })
    const curve = polyline3dCurve(poly)
    // The vector area of the ring the vertices close (3dpoly/p08).
    let area: Vec3 = { x: 0, y: 0, z: 0 }
    const v = curve.vertices
    for (let i = 0; i < v.length; i++) {
      area = add3(area, cross3(v[i], v[(i + 1) % v.length]))
    }
    const length = this.n9(polyline3dLength(curve))
    // Points in no one plane have no area, and their length is `length`
    // even closed (list/p112, p117); coplanar ones an area (p118).
    if (!coplanarPoints(v, area)) {
      this.say("listNotCoplanar")
      this.say("listLength", { length })
    } else {
      this.say("listArea", { area: this.n9(length3(area) / 2) })
      this.say(poly.closed ? "listPolylinePerimeter" : "listLength", {
        length,
      })
    }
    const vertex = (point: Vec3, mark: MessageId | null) => {
      this.header("vertex", poly)
      this.say("listVertexSpace")
      this.say("listVertex3dPoint", this.xyz(this.ucsPoint(point)))
      if (mark) this.say(mark)
    }
    if (poly.fit) {
      vertex(poly.vertices[0], "listVertexControl")
      for (const point of curve.vertices) vertex(point, "listVertexSplineFit")
      for (const point of poly.vertices.slice(1)) {
        vertex(point, "listVertexControl")
      }
    } else {
      for (const point of poly.vertices) vertex(point, null)
    }
    this.header("endSequence", poly)
  }

  /** The lines TEXT, ATTDEF and ATTRIBUTE share before their own. */
  private textOpening(
    name: ObjectName,
    wearing: Wearing,
    styleId: string,
    justify: TextJustify,
    point: Vec3,
    height: number
  ): void {
    this.header(name, wearing)
    const style = this.ctx.document.getTextStyle(styleId)
    this.say("listTextStyle", { style: style?.name ?? styleId })
    this.say("listTextAnnotative")
    // Every style here draws Arial (textFontMetrics), as Standard does.
    this.say("listTypeface", { font: "Arial" })
    this.say("listTextPoint", {
      ...this.xyz(point),
      point: this.ctx.text
        .message("listJustifyPoint", { justify: JUSTIFY_POINT[justify] })
        .padStart(16),
    })
    this.say("listTextHeight", { height: this.n9(height) })
  }

  private textClosing(
    entity: Entity,
    rotation: number,
    width: number,
    flags: MessageValues | null
  ): void {
    const tilted = this.extrusion(entity) !== null
    // Text off the UCS's plane gives no rotation in it (p436).
    if (!tilted) this.say("listTextRotation", { angle: this.a6(rotation) })
    this.say("listTextWidth", { factor: this.n9(width) })
    this.say("listTextOblique", { angle: this.a6(0) })
    // After the obliquing angle (p436); an ATTDEF's place is unprobed.
    this.sayExtrusion(entity)
    if (flags) {
      const normal = Object.values(flags).every((flag) => flag === "no")
      this.say("listAttributeFlags", {
        ...flags,
        normal: normal ? "yes" : "no",
      })
    }
    this.say("listTextGeneration")
  }

  private text(text: TextEntity): void {
    this.textOpening(
      "text",
      text,
      text.styleId,
      text.justify,
      this.at(text, text.position),
      text.height
    )
    this.say("listTextValue", { text: text.value })
    this.textClosing(text, this.ucsAngle(text, text.rotation), 1, null)
  }

  private attdef(definition: AttributeDefinitionEntity): void {
    this.textOpening(
      "attdef",
      definition,
      definition.styleId,
      definition.justify,
      this.at(definition, definition.position),
      definition.height
    )
    this.say("listAttributeDefault", { value: definition.value })
    this.say("listAttributePrompt", { prompt: definition.prompt })
    this.say("listAttributeTag", { tag: definition.tag })
    const { modes } = definition
    this.textClosing(
      definition,
      this.ucsAngle(definition, definition.rotation),
      1,
      {
        invisible: modes.invisible ? "yes" : "no",
        constant: modes.constant ? "yes" : "no",
        verify: modes.verify ? "yes" : "no",
        preset: modes.preset ? "yes" : "no",
      }
    )
  }

  private mtext(mtext: MTextEntity): void {
    this.header("mtext", mtext)
    const style = this.ctx.document.getTextStyle(mtext.styleId)
    this.say("listTextStyle", { style: style?.name ?? mtext.styleId })
    this.say("listTextAnnotative")
    this.say("listMtextLocation", this.xyz(this.at(mtext, mtext.position)))
    this.say("listMtextWidth", { width: this.n9(mtext.width) })
    this.say(
      "listMtextNormal",
      this.xyz(worldDirectionToUcs(this.settings.ucs, mtext.normal ?? UP))
    )
    this.say("listMtextRotation", {
      angle: this.a9(this.ucsAngle(mtext, mtext.rotation)),
    })
    this.say("listMtextHeight", { height: this.n9(mtext.height) })
    // `%gx = …`: the spacing as a multiple of single spacing, 5/3 of the
    // height (p412: 1x = 4.1667 at 2.5; p432: Exactly 0.48x = 2.0000).
    const factor = mtext.lineSpacingFactor
    this.say("listMtextSpacing", {
      style: mtext.lineSpacingStyle === "exactly" ? "exactly" : "multiple",
      factor: String(Number(factor.toPrecision(6))),
      distance: this.n9((factor * mtext.height * 5) / 3),
    })
    this.say("listMtextAttachment", { attachment: mtext.attachment })
    this.say("listMtextFlow")
    this.say("listMtextContents", { contents: mtext.contents })
  }

  private dimension(dim: DimensionEntity): void {
    this.header("dimension", dim)
    const tilted = this.extrusion(dim) !== null
    // A dimension says its plane first (p437).
    this.sayExtrusion(dim)
    this.say("listDimensionAssociative")
    const point = (p: Vec2) => this.xyz(this.at(dim, p))
    const geometry = dimensionGeometry(
      dim,
      this.ctx.document.getDimStyle(dim.styleId)
    )
    switch (dim.kind) {
      case "linear":
      case "aligned": {
        const rotation = normalizeDegrees(this.ucsAngle(dim, dim.rotation))
        const type =
          dim.kind === "aligned"
            ? "aligned"
            : tilted
              ? "notParallel"
              : Math.abs(rotation) < 1e-9 || Math.abs(rotation - 360) < 1e-9
                ? "horizontal"
                : Math.abs(rotation - 90) < 1e-9
                  ? "vertical"
                  : "rotated"
        this.say("listDimensionType", { type })
        if (type === "rotated") {
          this.say("listDimensionRotation", { angle: this.a6(rotation) })
        }
        this.say("listDimensionFirstExtension", point(dim.first))
        this.say("listDimensionSecondExtension", point(dim.second))
        // DXF 10, where the dimension line meets the second extension line.
        this.say("listDimensionLine", point(geometry.lineEnd))
        break
      }
      case "angular":
        // The three-point form (AcDb3PointAngularDimension), which LIST
        // types `arc` (p415); DIMANGULAR's two lines are not kept here.
        this.say("listDimensionType", { type: "arc" })
        this.say("listDimensionArcFirst", point(dim.first))
        this.say("listDimensionArcSecond", point(dim.second))
        this.say("listDimensionArcCenter", point(dim.vertex ?? dim.first))
        // DXF 16 lies a third of the way round from the arc's start (p415:
        // 15° of 0–45°; 17.7° of 0–53.1°), on the arc through the location.
        this.say("listDimensionArc", point(thirdOfArc(geometry, dim.linePoint)))
        break
      case "radius":
        this.say("listDimensionType", { type: "radial" })
        this.say("listDimensionRadialCenter", point(dim.first))
        this.say("listDimensionDefiningPoint", point(dim.second))
        break
      case "diameter":
        this.say("listDimensionType", { type: "diameter" })
        this.say(
          "listDimensionFarPoint",
          point(V.sub(V.scale(dim.first, 2), dim.second))
        )
        this.say("listDimensionDefiningPoint", point(dim.second))
        break
    }
    if (dim.textAngle !== undefined) {
      this.say("listDimensionTextAngle", {
        angle: this.a6(this.ucsAngle(dim, dim.textAngle)),
      })
    }
    const radial = dim.kind === "radius" || dim.kind === "diameter"
    // A radial dimension's text is where it was put (p416), any other's
    // where its grip put it, else its own middle.
    const user = radial || dim.textPoint !== undefined
    this.say("listDimensionTextPosition", {
      user: user ? "yes" : "no",
      ...point(radial ? dim.linePoint : (dim.textPoint ?? geometry.textPoint)),
    })
    if (dim.text !== undefined) {
      this.say("listDimensionTextModifier", { text: dim.text })
    } else {
      this.say("listDimensionDefaultText")
    }
    const style = this.ctx.document.getDimStyle(dim.styleId)
    this.say("listDimensionStyle", { style: style?.name ?? dim.styleId })
    // Its overrides at LUPREC, alphabetically (colors/s01, s02), with the
    // DIMUPT On that DIMRADIUS and DIMDIAMETER set as they place the text
    // themselves (p416, p439).
    const overrides = [
      ...dimVariables(dim.overrides ?? {}, (value) => this.length(value)),
      ...(radial ? [{ name: "DIMUPT", value: true }] : []),
    ].sort((a, b) => a.name.localeCompare(b.name))
    if (overrides.length > 0) {
      this.say("listDimensionOverrides")
      for (const { name, value } of overrides) {
        this.lines.push(this.ctx.text.dimOverrideLine(name, value))
      }
    }
    this.say("listDimensionAnnotative")
  }

  /**
   * Its area, its perimeter and its box in the UCS (region/p01, p07), the
   * box's coordinates left-aligned in nine as the console pads them.
   */
  private region(region: RegionEntity): void {
    this.header("region", region)
    this.say("listRegionArea", { area: this.length(regionArea(region)) })
    this.say("listRegionPerimeter", {
      perimeter: this.length(regionPerimeter(region)),
    })
    const points = region.faces.flatMap((face) =>
      face.loops.flatMap((loop) =>
        loop.flatMap((edge) => {
          // Within a ten-millionth of its size: past what LUPREC can show.
          const box = curveBox(edge)
          const size = V.distance(box.min, box.max)
          return curveTessellation(edge, Math.max(size * 1e-7, 1e-12)).points
        })
      )
    )
    const placed = points.map((p) => this.at(region, p))
    const low = (axis: "x" | "y" | "z") =>
      Math.min(...placed.map((p) => p[axis]))
    const high = (axis: "x" | "y" | "z") =>
      Math.max(...placed.map((p) => p[axis]))
    const left = (value: number) => this.length(value).padEnd(9)
    // Off the UCS's plane, the extent of its projection on the UCS's XY
    // plane, both bounds at the box's middle Z (list/p215–p217).
    const z = left((low("z") + high("z")) / 2)
    this.say("listRegionBounds", {
      minX: left(low("x")),
      minY: left(low("y")),
      minZ: z,
      maxX: left(high("x")),
      maxY: left(high("y")),
      maxZ: z,
    })
  }

  /**
   * What swept it and its box in the UCS (extrude/x01, x03: `Taper angle:
   * 330` for -30), padded as a region's.
   */
  private swept(solid: Solid3dEntity, sweep: SolidSweep): void {
    this.say("listSolidType", { type: sweep.kind })
    switch (sweep.kind) {
      case "extrusion":
        this.say("listExtrusionHeight", { height: this.length(sweep.height) })
        this.say("listTaperAngle", {
          angle: this.angle((sweep.taper * 180) / Math.PI),
        })
        break
      case "revolve": {
        // Signed and unturned as REVOLVE took them (r03: -90; r08: -30).
        const degrees = (radians: number) =>
          formatAngle((radians * 180) / Math.PI, this.settings)
        const axis = worldDirectionToUcs(this.settings.ucs, sweep.axis)
        const left = (value: number) => this.length(value).padEnd(10)
        this.say("listRevolveStart", { angle: degrees(sweep.start) })
        this.say("listRevolveAngle", { angle: degrees(sweep.angle) })
        this.say("listDirectionVector", {
          x: left(axis.x),
          y: left(axis.y),
          z: this.length(axis.z),
        })
        break
      }
      case "sweep":
        // sweep/s06, s45, s56: the angles at AUPREC, the length and the
        // scale at LUPREC; Bank `Off` along a planar path (s66).
        this.say("listSweepLength", { length: this.length(sweep.length) })
        this.say("listProfileRotation", {
          angle: this.angle((sweep.rotation * 180) / Math.PI),
        })
        this.say("listScaleAlongPath", { scale: this.length(sweep.scale) })
        this.say("listTwistAlongPath", {
          angle: this.angle((sweep.twist * 180) / Math.PI),
        })
        this.say("listBank", { bank: sweep.bank ? "on" : "off" })
        break
      case "loft":
        // loft/l01, l69, l128: its sections, its path and its guides.
        this.say("listLoftSections", { count: sweep.sections })
        this.say("listLoftPath", { count: sweep.path ? 1 : 0 })
        this.say("listLoftGuides", { count: sweep.guides ?? 0 })
        break
    }
    this.solidBounds(solid)
  }

  /** A solid's box in the UCS, padded as a region's: a swept one's, a composite's (union/k01). */
  private solidBounds(solid: Solid3dEntity): void {
    const ucs = this.settings.ucs
    const box = brepBox(
      brepMapped(
        solid.brep,
        (p) => worldPointToUcs(ucs, p),
        (d) => worldDirectionToUcs(ucs, d),
        false
      )
    )
    if (!box) return
    const left = (value: number) => this.length(value).padEnd(9)
    // A solid's words of its own in es and pt-BR, a region's are other
    // (sweeps/p329, p311; extrude/x01); English one.
    this.say("listSolidBounds", {
      minX: left(box.min.x),
      minY: left(box.min.y),
      minZ: left(box.min.z),
      maxX: left(box.max.x),
      maxY: left(box.max.y),
      maxZ: left(box.max.z),
    })
  }

  /**
   * Its history, and its primitive's parameters in the UCS: the base's
   * centre, the normal when it is not the UCS's Z, the sizes, the heading of
   * its X (solid/p01, p06, p13, w01, y01).
   */
  private solid(solid: Solid3dEntity): void {
    this.header("solid3d", solid)
    this.say("listSolidHistory")
    if (solid.sweep) {
      this.swept(solid, solid.sweep)
      return
    }
    const primitive = solid.primitive
    if (!primitive) {
      this.solidBounds(solid)
      return
    }
    const placed = primitiveInUcs(primitive, this.settings.ucs)
    this.say("listSolidType", { type: primitive.kind })
    this.say("listBoxPosition", this.leftXyz(placed.position))
    if (primitive.kind === "sphere") {
      this.say("listRoundRadius", { radius: this.length(primitive.radius) })
      return
    }
    if (placed.normal) this.say("listBoxNormal", this.leftXyz(placed.normal))
    const rotation = () =>
      this.say("listBoxRotation", { angle: this.angle(placed.rotation) })
    switch (primitive.kind) {
      case "box":
      case "wedge":
        this.say("listBoxLength", { length: this.length(primitive.length) })
        this.say("listBoxWidth", { width: this.length(primitive.width) })
        this.say("listBoxHeight", { height: this.length(primitive.height) })
        rotation()
        return
      case "pyramid": {
        // Inscribed is the circle the corners lie on, Circumscribed the one
        // the sides touch (y01: 7.0711 and 5.0000 for a radius of 5 given
        // Circumscribed).
        const apothem = Math.cos(Math.PI / primitive.sides)
        const radius = (r: number) => ({ radius: this.length(r) })
        this.say("listPyramidInscribedBase", radius(primitive.radius))
        this.say(
          "listPyramidCircumscribedBase",
          radius(primitive.radius * apothem)
        )
        this.say("listPyramidInscribedTop", radius(primitive.topRadius))
        this.say(
          "listPyramidCircumscribedTop",
          radius(primitive.topRadius * apothem)
        )
        this.say("listBoxHeight", { height: this.length(primitive.height) })
        rotation()
        this.say("listPyramidSides", { sides: primitive.sides })
        return
      }
      case "cylinder":
      case "cone": {
        // An elliptical one's radii by size, its Rotation its seam's
        // heading (c04, k03); a circle's alone (c01, k01).
        const radius = (r: number) => ({ radius: this.length(r) })
        const height = () =>
          this.say("listBoxHeight", { height: this.length(primitive.height) })
        const across = primitive.radiusY
        if (across === undefined) {
          if (primitive.kind === "cylinder") {
            this.say("listRoundRadius", radius(primitive.radius))
          } else {
            this.say("listConeBaseRadius", radius(primitive.radius))
            this.say("listConeTopRadius", radius(primitive.topRadius))
          }
          height()
          return
        }
        const major = Math.max(primitive.radius, across)
        const minor = Math.min(primitive.radius, across)
        if (primitive.kind === "cylinder") {
          this.say("listRoundMajorRadius", radius(major))
          this.say("listRoundMinorRadius", radius(minor))
        } else {
          this.say("listConeBaseMajorRadius", radius(major))
          this.say("listConeBaseMinorRadius", radius(minor))
          this.say("listConeTopMajorRadius", radius(primitive.topRadius))
        }
        height()
        rotation()
        return
      }
      case "torus":
        this.say("listTorusRadius", {
          radius: this.length(primitive.radius),
        })
        this.say("listTubeRadius", {
          radius: this.length(primitive.tubeRadius),
        })
        return
    }
  }

  private hatch(hatch: HatchEntity): void {
    this.header("hatch", hatch)
    // WHY by the name `_U` alone: AutoCAD lists that one as its language's
    // letter for User-defined with its spacing, and `U` or `_USER`, of the
    // same type, by name with a scale (probes hatchpat/p06, p06u, p06U).
    const user = hatch.patternId === "_U"
    if (hatch.gradient) {
      // Its angle as the hatch's (gradient/g11, g13: `Gradient Angle     13`
      // for 12.5 at AUPREC 0), and each language's own pattern word.
      this.say("listHatchPattern", {
        pattern: this.ctx.text.message("listHatchGradientPattern"),
      })
      this.say("listHatchAnnotative")
      this.say("listHatchGradientAngle", {
        angle: this.a6(this.storedAngle(hatch, hatch.gradient.angle)),
      })
      this.say(
        hatch.gradient.centered
          ? "listHatchGradientCentered"
          : "listHatchGradientNotCentered"
      )
    } else if (user) this.say("listHatchUserPattern")
    else this.say("listHatchPattern", { pattern: hatch.patternId })
    if (hatch.patternId !== "SOLID") {
      this.say("listHatchAnnotative")
      const scale = this.n9(hatch.patternScale)
      if (user) this.say("listHatchUserSpacing", { scale })
      else this.say("listHatchScale", { scale })
      this.say("listHatchAngle", {
        angle: this.a6(this.storedAngle(hatch, hatch.patternAngle)),
      })
    }
    this.say("listHatchNotAssociative")
    // Unpadded, as LWPOLYLINE's (p441: `Area      50.00`).
    this.say("listHatchArea", {
      area: this.length(objectArea(hatch)?.area ?? 0),
    })
    // WHY its origin through its OCS to the WCS, no elevation, no UCS, and
    // its angles as stored: each console writes them so whatever the current
    // UCS (list/p201, p206, p222, p223, p228).
    this.say(
      "listHatchOrigin",
      this.xyz(this.toWcs(this.toPlane(hatch, { ...hatch.origin, z: 0 })))
    )
  }

  /** A point of `insert`'s block, where the reference puts it, in the UCS. */
  private placed(insert: InsertEntity, block: BlockDefinition, p: Vec2): Vec3 {
    const local = {
      x: (p.x - block.basePoint.x) * insert.scaleX,
      y: (p.y - block.basePoint.y) * insert.scaleY,
    }
    return this.at(
      insert,
      V.add(insert.position, turned(local, insert.rotation))
    )
  }

  private insertLines(insert: InsertEntity): void {
    this.say("listInsertPoint", this.xyz(this.at(insert, insert.position)))
    const tilted = this.extrusion(insert) !== null
    this.say("listInsertScaleX", { scale: this.n9(insert.scaleX) })
    this.say("listInsertScaleY", { scale: this.n9(insert.scaleY) })
    // A reference off the UCS's plane gives no rotation in it (p437).
    if (!tilted) {
      this.say("listInsertRotation", {
        angle: this.a6(this.ucsAngle(insert, insert.rotation)),
      })
    }
    this.say("listInsertScaleZ", { scale: this.n9(Math.abs(insert.scaleX)) })
    this.sayExtrusion(insert)
    this.say("listInsertUnits", { unit: this.settings.unit })
    this.say("listInsertConversion", { factor: this.n9(1) })
    this.say("listInsertUniform")
    this.say("listInsertExploding")
    // A MINSERT's columns, then its rows, each only when there are several
    // (minsert/m07, m08).
    const { grid } = insert
    if (grid && grid.columns > 1) {
      this.say("listInsertColumns", { count: grid.columns })
      this.say("listInsertColumnSpacing", {
        spacing: this.n9(grid.columnSpacing),
      })
    }
    if (grid && grid.rows > 1) {
      this.say("listInsertRows", { count: grid.rows })
      this.say("listInsertRowSpacing", { spacing: this.n9(grid.rowSpacing) })
    }
  }

  private insert(insert: InsertEntity): void {
    this.header("insert", insert)
    const block = this.ctx.document.getBlock(insert.blockId)
    this.say("listInsertName", { name: block?.name ?? insert.blockId })
    if (block?.xref) this.say("listInsertXref")
    this.insertLines(insert)
    const attributes = insert.attributes ?? []
    if (!block || attributes.length === 0) return
    for (const attribute of attributes) this.attribute(insert, block, attribute)
    this.header("endSequence", insert)
  }

  /**
   * A reference's attribute, its text where the reference puts it: Y's
   * scale its height, X's over Y's its width (p418: 7.5000 and 0.6667 in a
   * reference at 2 by 3).
   */
  private attribute(
    insert: InsertEntity,
    block: BlockDefinition,
    attribute: BlockAttribute
  ): void {
    const sx = Math.abs(insert.scaleX)
    const sy = Math.abs(insert.scaleY)
    this.textOpening(
      "attribute",
      attribute,
      attribute.styleId,
      attribute.justify,
      this.placed(insert, block, attribute.position),
      attribute.height * sy
    )
    this.say("listAttributeValue", { value: attribute.value })
    this.say("listAttributeTag", { tag: attribute.tag })
    this.textClosing(
      insert,
      this.ucsAngle(insert, insert.rotation + attribute.rotation),
      sx / sy,
      {
        invisible: attribute.invisible ? "yes" : "no",
        constant: "no",
        verify: "no",
        preset: "no",
      }
    )
  }

  /** An associative array, AutoCAD's ARRAY object (arrays/p401–p406; p419, p434). */
  private array(insert: InsertEntity): void {
    const array = insert.array
    const block = this.ctx.document.getBlock(insert.blockId)
    if (!array || !block) return
    this.header("array", insert)
    const sx = Math.abs(insert.scaleX)
    const count = (value: number) => String(value).padStart(9)
    const spacing = (value: number) => this.n9(value * sx)
    // The ring and the path keep no rows: their defaults, one and a half times
    // the source across (p419: 6.0000 for a circle of radius 2).
    const source = arraySourceSize(
      entitiesBounds(block.entities),
      this.settings.ucs
    )
    // Nor levels: one, 1 apart (p420).
    const rows =
      array.kind === "rectangular"
        ? {
            rows: array.rows,
            spacing: array.rowSpacing,
            rise: array.rowElevation,
            levels: array.levels,
            levelSpacing: array.levelSpacing,
          }
        : {
            rows: 1,
            spacing: source.height * 1.5,
            rise: 0,
            levels: 1,
            levelSpacing: 1,
          }
    const rowLines = () => {
      this.say("listArrayRows", { count: count(rows.rows) })
      this.say("listArrayRowSpacing", { spacing: spacing(rows.spacing) })
      this.say("listArrayRowElevation", { spacing: this.n9(rows.rise) })
      this.say("listArrayLevels", { count: count(rows.levels) })
      this.say("listArrayLevelSpacing", {
        spacing: spacing(rows.levelSpacing),
      })
    }
    switch (array.kind) {
      case "rectangular":
        this.say("listArrayType", { kind: "rectangular" })
        this.say(
          "listArrayBasePoint",
          this.xyz(this.at(insert, insert.position))
        )
        this.say("listArrayColumns", { count: count(array.columns) })
        this.say("listArrayColumnSpacing", {
          spacing: spacing(array.colSpacing),
        })
        rowLines()
        this.say("listArrayAxisAngle", { angle: this.whole9(90) })
        break
      case "polar": {
        const center = this.placed(insert, block, array.center)
        const base = this.placed(insert, block, array.basePoint)
        this.say("listArrayType", { kind: "polar" })
        this.say("listArrayBasePoint", this.xyz(base))
        this.say("listArrayCenter", this.xyz(center))
        this.say("listArrayRadius", {
          radius: this.n9(length3(sub3(base, center))),
        })
        this.say("listArrayDirection", {
          direction: array.clockwise ? "clockwise" : "counterclockwise",
        })
        this.say("listArrayItems", { count: count(array.items) })
        this.say("listArrayAngleBetween", {
          angle: this.whole9(polarAngleBetween(array)),
        })
        this.say("listArrayFillAngle", { angle: this.whole9(array.fill) })
        rowLines()
        this.say("listArrayRotate", { answer: array.rotate ? "yes" : "no" })
        break
      }
      case "path": {
        const first = array.path.pieces[0]
        const start =
          first?.kind === "arc"
            ? V.add(
                first.center,
                V.scale(
                  { x: Math.cos(first.start), y: Math.sin(first.start) },
                  first.radius
                )
              )
            : (first?.a ?? insert.position)
        this.say("listArrayType", { kind: "path" })
        this.say("listArrayMethod", { method: array.method })
        this.say(
          "listArrayBasePoint",
          this.xyz(this.placed(insert, block, start))
        )
        this.say("listArrayItems", { count: count(array.items) })
        this.say("listArrayItemSpacing", {
          spacing: spacing(
            array.method === "measure"
              ? array.spacing
              : pathDivideStep(array.path, array.items)
          ),
        })
        this.say("listArrayStartOffset", { spacing: this.n9(0) })
        this.say("listArrayEndOffset", { spacing: this.n9(0) })
        rowLines()
        this.say("listArrayAlign", { answer: array.align ? "yes" : "no" })
        break
      }
    }
  }
}

function turned(v: Vec2, radians: number): Vec2 {
  const c = Math.cos(radians)
  const s = Math.sin(radians)
  return { x: v.x * c - v.y * s, y: v.x * s + v.y * c }
}

/**
 * A linetype's name as AutoCAD loaded it: acadiso.lin's in capitals (p427),
 * Continuous as the drawing has it.
 */
function linetypeName(id: string): string {
  return id === "Continuous" ? id : id.toUpperCase()
}

/** The point a third of the way round an angular dimension's arc (DXF 16). */
function thirdOfArc(
  geometry: ReturnType<typeof dimensionGeometry>,
  fallback: Vec2
): Vec2 {
  const arc = geometry.arc
  if (!arc) return fallback
  let sweep = arc.endAngle - arc.startAngle
  while (sweep <= 0) sweep += 2 * Math.PI
  const angle = arc.startAngle + sweep / 3
  return V.add(
    arc.center,
    V.scale({ x: Math.cos(angle), y: Math.sin(angle) }, arc.radius)
  )
}

/** Whether a closed spline's curve crosses itself, on its query tessellation. */
function crossesItself(spline: SplineEntity): boolean {
  const points = splinePolyline(spline)
  const n = points.length - 1
  const cross = (a: Vec2, b: Vec2, c: Vec2) =>
    (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x)
  for (let i = 0; i < n; i++) {
    for (let j = i + 2; j < n; j++) {
      if (i === 0 && j === n - 1) continue
      const [a, b, c, d] = [points[i], points[i + 1], points[j], points[j + 1]]
      // A crossing on a vertex counts (p429's loop crosses at one, 15,5).
      const [ac, ad] = [cross(a, b, c), cross(a, b, d)]
      const [ca, cb] = [cross(c, d, a), cross(c, d, b)]
      if (
        ac * ad <= 0 &&
        ca * cb <= 0 &&
        !(ac === 0 && ad === 0) &&
        !(ca === 0 && cb === 0)
      ) {
        return true
      }
    }
  }
  return false
}

/**
 * Whether `points` lie in one plane: the plane of their vector area (twice
 * its size, `area`), each point within a ten-millionth of their extent of
 * it. Points with no area (on one line) are in one.
 */
function coplanarPoints(points: readonly Vec3[], area: Vec3): boolean {
  const size = length3(area)
  if (size === 0 || points.length < 4) return true
  const normal = { x: area.x / size, y: area.y / size, z: area.z / size }
  const [first] = points
  const extent = Math.max(...points.map((p) => length3(sub3(p, first))))
  return points.every((p) => {
    const d = sub3(p, first)
    return (
      Math.abs(d.x * normal.x + d.y * normal.y + d.z * normal.z) <=
      extent * 1e-7
    )
  })
}
