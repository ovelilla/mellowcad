import { Vec2, V } from "../geometry/Vec2"
import { createInsert } from "./entityFactories"
import { entityBounds } from "./entityQueries"
import type {
  BlockId,
  BlockLookup,
  LineSpacingStyle,
  MLeaderBlockContent,
  MLeaderBranch,
  MLeaderContent,
  MLeaderEntity,
  MLeaderPath,
  MLeaderStyleData,
  MLeaderText,
  MTextEntity,
} from "./entityTypes"
import { createMText, mtextLayout, mtextToWorld } from "./mtext"
import { createMLeader, mapMLeader } from "./multileaders"
import { measureTextInk } from "./text"
import type { TextStyleId } from "./textStyles"

/**
 * How MLEADER makes one, its style's values as its options leave them:
 * the leader type, the landing on or off and its length.
 */
export interface MLeaderMaking {
  readonly style: MLeaderStyleData
  readonly path: MLeaderPath
  readonly dogleg: boolean
  readonly doglegLength: number
}

/** A text MLEADER places: what its editor or a selected MTEXT holds. */
export interface MLeaderTextSource {
  readonly contents: string
  readonly height: number
  readonly width: number
  readonly styleId: TextStyleId
  readonly lineSpacingStyle?: LineSpacingStyle
  readonly lineSpacingFactor?: number
}

/**
 * What a new multileader holds besides its leader: a text placed against its
 * landing, a block placed so, or a content already placed (Content first),
 * which the landing comes to.
 */
export type MLeaderContentSource =
  | { readonly kind: "mtext"; readonly text: MLeaderTextSource }
  | { readonly kind: "block"; readonly blockId: BlockId }
  | { readonly kind: "placed"; readonly content: MLeaderContent }

/**
 * From the top of a text to the middle of its top line, where the landing
 * meets it (the Standard style's Middle of top line, mleader/desktop
 * 2026-12-16): half the first baseline's depth and the deepest ink below a
 * baseline — `PRE` at 4 is 2, `HELLO` and `AB\PCD` (CD's overshoot) 2.0341,
 * the same in AutoCAD for a line without one below it. Arimo's overshoot is
 * a little shallower than Arial's (2.0273 here): `measureTextInk`'s WHY.
 */
export function mleaderTopLineMiddle(text: MLeaderTextSource): number {
  const layout = mtextLayout(
    createMText(V.zero(), text.contents, {
      height: text.height,
      width: text.width,
      attachment: "tl",
      lineSpacingStyle: text.lineSpacingStyle ?? "atLeast",
      lineSpacingFactor: text.lineSpacingFactor ?? 1,
      id: "mleader-measure",
    })
  )
  const depth = layout.y1 - layout.lines[0].y
  const descent = Math.max(
    0,
    ...layout.lines.map((line) => -measureTextInk(line.value, text.height).y0)
  )
  return (depth + descent) / 2
}

/** The widest line's ink of a text set Top Left, from its left edge. */
function textInkWidth(text: MLeaderTextSource): number {
  const layout = mtextLayout(
    createMText(V.zero(), text.contents, {
      height: text.height,
      width: text.width,
      attachment: "tl",
      id: "mleader-measure",
    })
  )
  return Math.max(
    0,
    ...layout.lines.map((line) => {
      const ink = measureTextInk(line.value, text.height)
      return line.start + ink.x1
    })
  )
}

/**
 * Which way a branch's dogleg runs from its landing: along X away from the
 * leader coming in (`from`), +X where it comes straight down or up
 * (mleader/a3, a4, b5).
 */
export function mleaderSide(from: Vec2, landing: Vec2): Vec2 {
  return landing.x >= from.x ? { x: 1, y: 0 } : { x: -1, y: 0 }
}

/**
 * A multileader from its leader's points, the arrowhead's first and the
 * point the leader ends at last, as MLEADER makes one by arrowhead or
 * landing first (mleader/a3, a6, a7, b3; desktop 2026-12-16). A straight
 * leader with a landing ends at its landing and the dogleg runs on; with a
 * spline or no landing the leader ends where the dogleg would, and the
 * landing is kept a dogleg short of it. The text goes Top Left a landing
 * gap past the dogleg's end, or Top Right before it, its top line's middle
 * on the landing (`mleaderTopLineMiddle`); a block so its extents touch the
 * dogleg's end, their middle on the landing, with no gap (a6).
 */
export function mleaderFromPoints(
  points: readonly Vec2[],
  making: MLeaderMaking,
  source: MLeaderContentSource | null,
  options: {
    readonly id: string
    readonly layerId: string
    readonly blocks?: BlockLookup
    readonly planeOrigin: Vec2
  }
): MLeaderEntity {
  const picked = points[points.length - 1]
  const from = points[points.length - 2] ?? picked
  const direction = mleaderSide(from, picked)
  const run = V.scale(direction, making.doglegLength)
  const endsAtLanding = making.dogleg && making.path === "straight"
  const landing = endsAtLanding ? picked : V.sub(picked, run)
  const end = V.add(landing, run)
  const branch: MLeaderBranch = {
    landing,
    direction,
    doglegLength: making.doglegLength,
    lines: [points.slice(0, -1)],
  }
  const content =
    source === null
      ? undefined
      : contentAt(source, end, landing, direction, making, options.blocks)
  return made([branch], making, content, end, options)
}

function contentAt(
  source: MLeaderContentSource,
  end: Vec2,
  landing: Vec2,
  direction: Vec2,
  making: MLeaderMaking,
  blocks: BlockLookup | undefined
): MLeaderContent | undefined {
  if (source.kind === "placed") return source.content
  if (source.kind === "block") {
    const bounds = blockExtents(source.blockId, blocks)
    const x = direction.x > 0 ? end.x - bounds.min.x : end.x - bounds.max.x
    const y = landing.y - (bounds.min.y + bounds.max.y) / 2
    return blockContent(source.blockId, { x, y })
  }
  const text = source.text
  const rightward = direction.x > 0
  return textContent(
    text,
    {
      x: end.x + direction.x * making.style.landingGap,
      y: landing.y + mleaderTopLineMiddle(text),
    },
    rightward ? "tl" : "tr"
  )
}

function textContent(
  text: MLeaderTextSource,
  position: Vec2,
  attachment: "tl" | "tr"
): MLeaderText {
  return {
    kind: "mtext",
    position,
    contents: text.contents,
    height: text.height,
    width: text.width,
    rotation: 0,
    attachment,
    lineSpacingStyle: text.lineSpacingStyle ?? "atLeast",
    lineSpacingFactor: text.lineSpacingFactor ?? 1,
    styleId: text.styleId,
  }
}

function blockContent(blockId: BlockId, position: Vec2): MLeaderBlockContent {
  return {
    kind: "block",
    blockId,
    position,
    scaleX: 1,
    scaleY: 1,
    rotation: 0,
  }
}

/** A block's extents about its base point, as a reference at 0,0 shows it. */
function blockExtents(blockId: BlockId, blocks: BlockLookup | undefined) {
  return entityBounds(
    createInsert(blockId, V.zero(), { id: "mleader-measure" }),
    blocks
  )
}

/**
 * Content first: a text's box from two corners, Top Left at the top of the
 * left one, the width between them (desktop 2026-12-16: 60,60 and 30,40 make
 * 30,60 and 30 wide).
 */
export function mleaderTextBox(
  first: Vec2,
  second: Vec2
): { readonly position: Vec2; readonly width: number } {
  return {
    position: {
      x: Math.min(first.x, second.x),
      y: Math.max(first.y, second.y),
    },
    width: Math.abs(second.x - first.x),
  }
}

/** A text MLEADER placed Top Left at `position` by Content first. */
export function mleaderPlacedText(
  text: MLeaderTextSource,
  position: Vec2
): MLeaderText {
  return textContent(text, position, "tl")
}

/** A block MLEADER placed at `position` by Content first. */
export function mleaderPlacedBlock(
  blockId: BlockId,
  position: Vec2
): MLeaderBlockContent {
  return blockContent(blockId, position)
}

/**
 * Content first: the multileader whose leader runs from `arrowhead` to the
 * side of its content nearer it, past the content's middle (Autodesk's "How
 * to stop multileader from switching sides"; desktop 2026-12-16, mleader/
 * c1). Its text stays put: left of the arrowhead it stays Top Left at its
 * box's edge, the landing a gap before it; right of it, Top Right at its
 * widest line's ink, the landing a gap past it (HELLO, 10,30 in a box 30
 * wide, became Top Right at 27.6262). Its landing's height is the top
 * line's middle. A block's extents' side is the dogleg's end, at their
 * middle's height, with no gap (c1). No arrowhead (leader type None) makes
 * it with no leader (c4).
 */
export function mleaderToContent(
  content: MLeaderContent,
  arrowhead: Vec2 | null,
  making: MLeaderMaking,
  options: {
    readonly id: string
    readonly layerId: string
    readonly blocks?: BlockLookup
    readonly planeOrigin: Vec2
  }
): MLeaderEntity {
  if (content.rotation === 0) {
    return levelToContent(content, arrowhead, making, options)
  }
  // A turned text (select Mtext's): worked out in its own frame and turned
  // back, its landing along its baseline (**unverified**: no probe turns one).
  const pivot = content.position
  const turn = (angle: number) => {
    const cos = Math.cos(angle)
    const sin = Math.sin(angle)
    return (point: Vec2): Vec2 => {
      const d = V.sub(point, pivot)
      return {
        x: pivot.x + d.x * cos - d.y * sin,
        y: pivot.y + d.x * sin + d.y * cos,
      }
    }
  }
  const back = turn(-content.rotation)
  const level = levelToContent(
    { ...content, rotation: 0 },
    arrowhead && back(arrowhead),
    making,
    { ...options, planeOrigin: back(options.planeOrigin) }
  )
  return mapMLeader(level, turn(content.rotation))
}

function levelToContent(
  content: MLeaderContent,
  arrowhead: Vec2 | null,
  making: MLeaderMaking,
  options: {
    readonly id: string
    readonly layerId: string
    readonly blocks?: BlockLookup
    readonly planeOrigin: Vec2
  }
): MLeaderEntity {
  let toLeft: boolean
  let end: Vec2
  let placed = content
  if (content.kind === "mtext") {
    const text = sourceOf(content)
    const y = content.position.y - mleaderTopLineMiddle(text)
    const layout = mtextLayout(
      createMText(V.zero(), content.contents, {
        height: content.height,
        width: content.width,
        attachment: "tl",
        id: "mleader-measure",
      })
    )
    const left = content.position.x
    const right = left + textInkWidth(text)
    toLeft =
      arrowhead === null || arrowhead.x <= left + (layout.x1 - layout.x0) / 2
    const gap = making.style.landingGap
    end = toLeft ? { x: left - gap, y } : { x: right + gap, y }
    placed = toLeft
      ? { ...content, attachment: "tl" }
      : {
          ...content,
          attachment: "tr",
          position: { x: right, y: content.position.y },
        }
  } else {
    const bounds = entityBounds(
      createInsert(content.blockId, content.position, {
        scaleX: content.scaleX,
        scaleY: content.scaleY,
        rotation: content.rotation,
        id: "mleader-measure",
      }),
      options.blocks
    )
    const y = (bounds.min.y + bounds.max.y) / 2
    toLeft =
      arrowhead === null || arrowhead.x <= (bounds.min.x + bounds.max.x) / 2
    end = { x: toLeft ? bounds.min.x : bounds.max.x, y }
  }
  const direction = { x: toLeft ? 1 : -1, y: 0 }
  const run = V.scale(direction, making.doglegLength)
  const branches: MLeaderBranch[] = arrowhead
    ? [
        {
          landing: V.sub(end, run),
          direction,
          doglegLength: making.doglegLength,
          lines: [[arrowhead]],
        },
      ]
    : []
  return made(branches, making, placed, end, options)
}

function sourceOf(content: MLeaderText): MLeaderTextSource {
  return {
    contents: content.contents,
    height: content.height,
    width: content.width,
    styleId: content.styleId,
    lineSpacingStyle: content.lineSpacingStyle,
    lineSpacingFactor: content.lineSpacingFactor,
  }
}

/**
 * The bits of the object's 90 MLEADER sets (mleader/a3, a6, a7, b3; desktop
 * 2026-12-16), by AcDbMLeader's PropertyOverrideType: the content type
 * always, the leader type and the landing where they leave the style's, a
 * dogleg of another length, a text's alignment and default text, a block's
 * id, scale and rotation.
 */
function overrideFlags(
  making: MLeaderMaking,
  content: MLeaderContent | undefined
): number {
  let flags = 1 << 10
  if (making.path !== making.style.path) flags |= 1 << 0
  if (making.dogleg !== making.style.dogleg) flags |= 1 << 6
  if (making.doglegLength !== making.style.doglegLength) flags |= 1 << 7
  if (content?.kind === "mtext") flags |= (1 << 14) | (1 << 18)
  if (content?.kind === "block") flags |= (1 << 19) | (1 << 21) | (1 << 22)
  return flags
}

function made(
  branches: readonly MLeaderBranch[],
  making: MLeaderMaking,
  content: MLeaderContent | undefined,
  end: Vec2,
  options: {
    readonly id: string
    readonly layerId: string
    readonly planeOrigin: Vec2
  }
): MLeaderEntity {
  const base = createMLeader(branches, {
    id: options.id,
    layerId: options.layerId,
    path: making.path,
    dogleg: making.dogleg,
    style: making.style,
    ...(content ? { content } : {}),
  })
  return {
    ...base,
    kept: {
      ...base.kept,
      base: end,
      planeOrigin: options.planeOrigin,
      overrideFlags: overrideFlags(making, content),
      doglegLength: making.doglegLength,
    },
  }
}

/**
 * Content first's select Mtext: the MTEXT as the multileader's text, Top
 * Left at its box's left edge (mleader/c2, m02). Its landing is worked out
 * at the old top as for a text of the style's height, and the text hung
 * from it by its own: `HELLO WORLD` at 2.5, its top at 31.2935, lands at
 * 29.2594 and goes up to 30.5307; `AB\PCD` at 2.5 Top Left at 80 lands at
 * 77.9659 and goes to 79.2372.
 */
export function mleaderTextFromMText(
  mtext: MTextEntity,
  styleHeight: number
): MLeaderText {
  const layout = mtextLayout(mtext)
  const topLeft = mtextToWorld(mtext, layout.x0, layout.y1)
  const source: MLeaderTextSource = {
    contents: mtext.contents,
    height: mtext.height,
    width: mtext.width,
    styleId: mtext.styleId,
    lineSpacingStyle: mtext.lineSpacingStyle,
    lineSpacingFactor: mtext.lineSpacingFactor,
  }
  const rise =
    mleaderTopLineMiddle(source) -
    mleaderTopLineMiddle({ ...source, height: styleHeight })
  const up = { x: -Math.sin(mtext.rotation), y: Math.cos(mtext.rotation) }
  return {
    ...textContent(source, V.add(topLeft, V.scale(up, rise)), "tl"),
    rotation: mtext.rotation,
  }
}
