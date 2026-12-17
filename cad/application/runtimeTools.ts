import { Tool } from "./tools/Tool"
import { SelectTool } from "./tools/SelectTool"
import { LineTool } from "./tools/LineTool"
import { PolylineTool } from "./tools/PolylineTool"
import { Polyline3dTool } from "./tools/Polyline3dTool"
import { CircleTool } from "./tools/CircleTool"
import { ArcTool } from "./tools/ArcTool"
import { EllipseTool } from "./tools/EllipseTool"
import { SplineTool, defaultSplineSettings } from "./tools/SplineTool"
import { RectangleTool } from "./tools/RectangleTool"
import { PolygonTool } from "./tools/PolygonTool"
import { HatchTool } from "./tools/HatchTool"
import { HatchEditTool } from "./tools/HatchEditTool"
import { BlockTool } from "./tools/BlockTool"
import { InsertTool } from "./tools/InsertTool"
import { TextTool } from "./tools/TextTool"
import { MTextTool } from "./tools/MTextTool"
import { TextEditTool } from "./tools/TextEditTool"
import { AttDefTool } from "./tools/AttDefTool"
import { AttEditTool } from "./tools/AttEditTool"
import { AttDispTool } from "./tools/AttDispTool"
import { PurgeTool } from "./tools/PurgeTool"
import { DimensionTool } from "./tools/DimensionTool"
import { DimensionChainTool } from "./tools/DimensionChainTool"
import { RadialDimensionTool } from "./tools/RadialDimensionTool"
import { AngularDimensionTool } from "./tools/AngularDimensionTool"
import { DimSpaceTool } from "./tools/DimSpaceTool"
import { DimStyleTool } from "./tools/DimStyleTool"
import { OffsetTool } from "./tools/OffsetTool"
import { MoveTool } from "./tools/MoveTool"
import { Move3dTool } from "./tools/Move3dTool"
import { CopyTool } from "./tools/CopyTool"
import { StretchTool } from "./tools/StretchTool"
import { RotateTool } from "./tools/RotateTool"
import { Rotate3dTool } from "./tools/Rotate3dTool"
import { ScaleTool } from "./tools/ScaleTool"
import { MirrorTool } from "./tools/MirrorTool"
import { ArrayTool } from "./tools/ArrayTool"
import { ArrayPolarTool } from "./tools/ArrayPolarTool"
import { ArrayPathTool } from "./tools/ArrayPathTool"
import { ArrayCommandTool } from "./tools/ArrayCommandTool"
import { TrimTool } from "./tools/TrimTool"
import { ExtendTool } from "./tools/ExtendTool"
import type { TrimExtendMode } from "./tools/EdgeEditTool"
import type { ArrayAssociativity } from "./tools/arrayObject"
import { FilletTool } from "./tools/FilletTool"
import { ChamferTool } from "./tools/ChamferTool"
import { EraseTool } from "./tools/EraseTool"
import { ExplodeTool } from "./tools/ExplodeTool"
import { JoinTool } from "./tools/JoinTool"
import { RegionTool } from "./tools/RegionTool"
import { BoxTool } from "./tools/BoxTool"
import { PyramidTool } from "./tools/PyramidTool"
import { RoundSolidTool } from "./tools/RoundSolidTool"
import { solidDefaults } from "./tools/solidDefaults"
import { ExtrudeTool } from "./tools/ExtrudeTool"
import { RevolveTool } from "./tools/RevolveTool"
import { LoftTool } from "./tools/LoftTool"
import { SweepTool } from "./tools/SweepTool"
import { PresspullTool } from "./tools/PresspullTool"
import { PlaneCutTool } from "./tools/PlaneCutTool"
import { EdgeBlendTool } from "./tools/EdgeBlendTool"
import { SolideditTool, solideditSettings } from "./tools/SolideditTool"
import { sweepSettings } from "./tools/sweepSettings"
import { RegionBooleanTool, SubtractTool } from "./tools/RegionBooleanTool"
import { BreakTool } from "./tools/BreakTool"
import { SplineEditTool } from "./tools/SplineEditTool"
import { PolylineEditTool } from "./tools/PolylineEditTool"
import { MatchPropTool } from "./tools/MatchPropTool"
import { ChPropTool } from "./tools/ChPropTool"
import { CopyClipTool } from "./tools/CopyClipTool"
import { PasteTool } from "./tools/PasteTool"
import { MeasureTool } from "./tools/MeasureTool"
import { IdTool } from "./tools/IdTool"
import { PointTool } from "./tools/PointTool"
import { RayTool } from "./tools/RayTool"
import { XlineTool } from "./tools/XlineTool"
import { SolidTool } from "./tools/SolidTool"
import { Face3dTool } from "./tools/Face3dTool"
import { Mesh3dTool } from "./tools/Mesh3dTool"
import { LeaderTool } from "./tools/LeaderTool"
import { MLeaderTool } from "./tools/MLeaderTool"
import { WipeoutTool } from "./tools/WipeoutTool"
import { DivideTool } from "./tools/DivideTool"
import { ListTool } from "./tools/ListTool"
import { MassPropTool } from "./tools/MassPropTool"
import { ZoomTool } from "./tools/ZoomTool"
import { PanTool } from "./tools/PanTool"
import { DashPanTool } from "./tools/DashPanTool"
import { UcsTool } from "./tools/UcsTool"
import { UcsIconTool } from "./tools/UcsIconTool"
import { PlanTool } from "./tools/PlanTool"
import { ElevTool } from "./tools/ElevTool"
import { VPointTool } from "./tools/VPointTool"
import { ViewTool } from "./tools/ViewTool"
import { OrbitTool } from "./tools/OrbitTool"
import { NavVCubeTool } from "./tools/NavVCubeTool"
import { VsCurrentTool } from "./tools/VsCurrentTool"
import { FillTool } from "./tools/FillTool"
import { LtScaleTool } from "./tools/LtScaleTool"
import { AuPrecTool } from "./tools/AuPrecTool"
import type { SystemVariableTool } from "./tools/SystemVariableTool"
import { UndoTool } from "./tools/UndoTool"
import { MredoTool } from "./tools/MredoTool"
import { RegenTool } from "./tools/RegenTool"
import { OsnapTool } from "./tools/OsnapTool"
import { SnapTool } from "./tools/SnapTool"
import { ColorTool } from "./tools/ColorTool"
import { LayerTool } from "./tools/LayerTool"
import { LinetypeTool } from "./tools/LinetypeTool"
import { LweightTool } from "./tools/LweightTool"

/**
 * Every tool the runtime registers, in registration order — which is the order
 * the toolbar shows them in. The ones the runtime holds as fields (it has to
 * drive them directly) are passed in rather than built here.
 */
export function defaultTools(
  textEdit: TextEditTool,
  insert: InsertTool,
  paste: PasteTool,
  attEdit: AttEditTool,
  setvar: SystemVariableTool,
  pedit: PolylineEditTool,
  splineEdit: SplineEditTool
): Tool[] {
  const circleRadius = { radius: 0 }
  const primitives = solidDefaults()
  const sweeps = sweepSettings()
  const solidedit = solideditSettings(sweeps, primitives)
  const trimExtendMode: TrimExtendMode = { standard: false, edgeExtend: false }
  const splineSettings = defaultSplineSettings()
  const associativity: ArrayAssociativity = { associative: true }
  const arrays = {
    Rectangular: new ArrayTool(associativity),
    POlar: new ArrayPolarTool(associativity),
    PAth: new ArrayPathTool(associativity),
  }
  return [
    new SelectTool(),
    new LineTool(),
    new PolylineTool(),
    new CircleTool("center", "circle", "c", circleRadius),
    new CircleTool("centerDiameter", "circlediameter", undefined, circleRadius),
    new CircleTool("twoPoint", "circle2p", undefined, circleRadius),
    new CircleTool("threePoint", "circle3p", undefined, circleRadius),
    new ArcTool("threePoint", "arc"),
    new ArcTool("startCenterEnd", "arcsce"),
    new ArcTool("centerStartEnd", "arccse"),
    new EllipseTool("axis", "ellipse", "el"),
    new EllipseTool("center", "ellipsecenter"),
    new EllipseTool("arc", "ellipsearc"),
    new SplineTool("spline", null, splineSettings),
    new SplineTool("splinefit", "fit", splineSettings),
    new SplineTool("splinecv", "cv", splineSettings),
    new Polyline3dTool(),
    new XlineTool(),
    new RayTool(),
    new PointTool(),
    new SolidTool(),
    new Face3dTool(),
    new Mesh3dTool(),
    new LeaderTool(),
    new MLeaderTool(),
    new WipeoutTool(),
    new DivideTool("divide", "divide"),
    new DivideTool("measure", "measuresegments"),
    new RectangleTool(),
    new PolygonTool(),
    new HatchTool(),
    new HatchEditTool(),
    new BlockTool(),
    insert,
    new InsertTool("minsert", insert.name),
    attEdit,
    new AttDefTool(),
    new AttDispTool(),
    new PurgeTool(),
    new TextTool(),
    new MTextTool(),
    textEdit,
    new DimensionTool("linear", "dimlinear"),
    new DimensionTool("aligned", "dimaligned"),
    new DimensionTool("linear", "dimhorizontal", "horizontal"),
    new DimensionTool("linear", "dimvertical", "vertical"),
    new DimensionTool("linear", "dimrotated", "rotated"),
    new RadialDimensionTool("radius", "dimradius"),
    new RadialDimensionTool("diameter", "dimdiameter"),
    new AngularDimensionTool(),
    new DimensionChainTool("baseline", "dimbaseline"),
    new DimensionChainTool("continue", "dimcontinue"),
    new DimSpaceTool(),
    new DimStyleTool(),
    new OffsetTool(),
    new MoveTool(),
    new Move3dTool(),
    new CopyTool(),
    new StretchTool(),
    new RotateTool(),
    new Rotate3dTool(),
    new ScaleTool(),
    new MirrorTool(),
    new ArrayCommandTool(arrays),
    arrays.Rectangular,
    arrays.POlar,
    arrays.PAth,
    new TrimTool(trimExtendMode),
    new ExtendTool(trimExtendMode),
    new FilletTool(),
    new ChamferTool(),
    new EraseTool(),
    new ExplodeTool(),
    new JoinTool(),
    new RegionTool(),
    new RegionBooleanTool("union"),
    new SubtractTool(),
    new RegionBooleanTool("intersect"),
    new BoxTool("box", primitives),
    new BoxTool("wedge", primitives),
    new RoundSolidTool("cylinder", primitives),
    new RoundSolidTool("cone", primitives),
    new RoundSolidTool("sphere", primitives),
    new RoundSolidTool("torus", primitives),
    new PyramidTool(primitives),
    new ExtrudeTool(sweeps, primitives),
    new RevolveTool(sweeps),
    new LoftTool(sweeps),
    new SweepTool(sweeps),
    new PresspullTool(),
    new PlaneCutTool("slice"),
    new PlaneCutTool("section"),
    new EdgeBlendTool("fillet"),
    new EdgeBlendTool("chamfer"),
    new SolideditTool(null, solidedit),
    new SolideditTool("Extrude", solidedit),
    new SolideditTool("Move", solidedit),
    new SolideditTool("Offset", solidedit),
    new SolideditTool("Rotate", solidedit),
    new SolideditTool("Taper", solidedit),
    new SolideditTool("Delete", solidedit),
    new SolideditTool("Copy", solidedit),
    new BreakTool("gap", "break"),
    new BreakTool("atPoint", "breakatpoint"),
    splineEdit,
    pedit,
    new MatchPropTool(),
    new ChPropTool(),
    new CopyClipTool("copy", "copyclip"),
    new CopyClipTool("cut", "cutclip"),
    new CopyClipTool("base", "copybase"),
    paste,
    new MeasureTool("distance", "measure"),
    new MeasureTool("area", "measurearea"),
    new IdTool(),
    new ListTool(),
    new MassPropTool(),
    new ZoomTool(),
    new PanTool(),
    new DashPanTool(),
    new UcsTool(),
    new UcsIconTool(),
    new PlanTool(),
    new ElevTool(),
    new VPointTool(),
    new ViewTool(),
    new OrbitTool(),
    new NavVCubeTool(),
    new VsCurrentTool(),
    new RegenTool("regen"),
    new RegenTool("regenall"),
    new FillTool(),
    new LtScaleTool(),
    // AUPREC typed names SETVAR's last variable too (p162).
    new AuPrecTool(setvar.memory),
    setvar,
    new UndoTool(),
    new MredoTool(),
    new OsnapTool(),
    new SnapTool(),
    new ColorTool(),
    new LinetypeTool(),
    new LayerTool(),
    new LweightTool(),
  ]
}
