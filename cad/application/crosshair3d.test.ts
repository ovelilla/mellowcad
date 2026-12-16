import { describe, expect, it } from "vitest"

import { type CadHarness, createHarness } from "../../test/harness"
import { V, type Vec2 } from "../geometry/Vec2"
import type { Vec3 } from "../geometry/Vec3"
import { THEME } from "../scene/theme"

// Desktop crosshair3d (2026-12-16): AutoCAD 2027's crosshair off the screen's
// axes, CURSORSIZE 5, Options › 3D Modeling as installed (Show Z Axis on).

function answer(cad: CadHarness, ...texts: string[]): CadHarness {
  for (const text of texts) {
    cad.runtime.setCommandLineText(text)
    cad.runtime.submitCommandLine()
  }
  return cad
}

/** CURSORSIZE 5's half arm on a 1000 × 800 canvas: 2.5 % of its longer side. */
const ARM = 25

function harness(): CadHarness {
  return createHarness({ width: 1000, height: 800 })
}

const segmentsIn = (cad: CadHarness, color: string) =>
  cad
    .scene()
    .primitives.flatMap((primitive) =>
      primitive.kind === "segment" && primitive.stroke.color === color
        ? [primitive]
        : []
    )

/** The crosshair's arm in `color`: where it starts (behind) and ends (ahead). */
function arm(cad: CadHarness, color: string): { a: Vec2; b: Vec2 } {
  const found = segmentsIn(cad, color)
  expect(found).toHaveLength(1)
  return found[0]
}

/** A world direction as the view draws it, per pixel of length in space. */
function onScreen(cad: CadHarness, direction: Vec3): Vec2 {
  const { viewport } = cad.runtime
  const origin = viewport.worldToScreen({ x: 0, y: 0, z: 0 })
  return V.scale(
    V.sub(viewport.worldToScreen(direction), origin),
    1 / viewport.scale
  )
}

/** The arm runs along `dir` (per pixel in space), 1.5 arms ahead, 0.75 behind. */
function expectArm(
  cad: CadHarness,
  color: string,
  centre: Vec2,
  dir: Vec2
): void {
  const { a, b } = arm(cad, color)
  expect(b.x - centre.x).toBeCloseTo(dir.x * ARM * 1.5, 6)
  expect(b.y - centre.y).toBeCloseTo(dir.y * ARM * 1.5, 6)
  expect(a.x - centre.x).toBeCloseTo(-dir.x * ARM * 0.75, 6)
  expect(a.y - centre.y).toBeCloseTo(-dir.y * ARM * 0.75, 6)
}

const tints = [THEME.crosshairX, THEME.crosshairY, THEME.crosshairZ]

describe("the 3D crosshair", () => {
  // d01-1, d01-4: in plan, whatever the visual style, the flat white cross.
  it("stays the flat cross in plan with the WCS", () => {
    const cad = harness()
    cad.moveTo({ x: 10, y: 10 })
    expect(segmentsIn(cad, THEME.crosshair)).toHaveLength(2)
    for (const tint of tints) expect(segmentsIn(cad, tint)).toHaveLength(0)
  })

  // d01-2, d01-8: arms along the UCS's X, Y and Z, tinted red, green and
  // blue, longer ahead than behind; the pick box stays white at Command:.
  it("draws an arm along each UCS axis in a 3D view", () => {
    const cad = answer(harness(), "-VIEW", "_SEISO")
    cad.moveTo({ x: 0, y: 0, z: 0 })
    const centre = pixelCentre(
      cad.runtime.viewport.worldToScreen({ x: 0, y: 0 })
    )
    expectArm(
      cad,
      THEME.crosshairX,
      centre,
      onScreen(cad, { x: 1, y: 0, z: 0 })
    )
    expectArm(
      cad,
      THEME.crosshairY,
      centre,
      onScreen(cad, { x: 0, y: 1, z: 0 })
    )
    expectArm(
      cad,
      THEME.crosshairZ,
      centre,
      onScreen(cad, { x: 0, y: 0, z: 1 })
    )
    const pickBox = cad
      .scene()
      .primitives.filter(
        (primitive) =>
          primitive.kind === "rect" &&
          primitive.stroke?.color === THEME.crosshair
      )
    expect(pickBox).toHaveLength(1)
    expect(segmentsIn(cad, THEME.crosshair)).toHaveLength(0)
  })

  // d01-3: Conceptual draws the same crosshair as 2D Wireframe.
  it("is the same in a shaded visual style", () => {
    const wire = answer(harness(), "-VIEW", "_SEISO")
    const shaded = answer(harness(), "-VIEW", "_SEISO", "VSCURRENT", "_C")
    for (const cad of [wire, shaded]) cad.moveTo({ x: 0, y: 0, z: 0 })
    for (const tint of tints) {
      expect(arm(shaded, tint)).toEqual(arm(wire, tint))
    }
  })

  // d02-1: the arms turn with a tilted UCS.
  it("follows a tilted UCS", () => {
    const cad = answer(harness(), "-VIEW", "_SEISO", "UCS", "_X", "30")
    cad.moveTo({ x: 0, y: 0, z: 0 })
    const centre = pixelCentre(
      cad.runtime.viewport.worldToScreen({ x: 0, y: 0 })
    )
    const turn = (30 * Math.PI) / 180
    expectArm(
      cad,
      THEME.crosshairX,
      centre,
      onScreen(cad, { x: 1, y: 0, z: 0 })
    )
    expectArm(
      cad,
      THEME.crosshairY,
      centre,
      onScreen(cad, { x: 0, y: Math.cos(turn), z: Math.sin(turn) })
    )
    expectArm(
      cad,
      THEME.crosshairZ,
      centre,
      onScreen(cad, { x: 0, y: -Math.sin(turn), z: Math.cos(turn) })
    )
  })

  // d02-3: in plan, a UCS turned off the screen's axes turns the crosshair,
  // its Z a dot that is not drawn; d02-4: a quarter turn keeps it flat.
  it("turns in plan with a UCS rotated about Z", () => {
    const turned = answer(harness(), "UCS", "_Z", "20")
    turned.moveTo({ x: 0, y: 0 })
    const centre = pixelCentre(
      turned.runtime.viewport.worldToScreen({ x: 0, y: 0 })
    )
    const turn = (20 * Math.PI) / 180
    expectArm(turned, THEME.crosshairX, centre, {
      x: Math.cos(turn),
      y: -Math.sin(turn),
    })
    expectArm(turned, THEME.crosshairY, centre, {
      x: -Math.sin(turn),
      y: -Math.cos(turn),
    })
    expect(segmentsIn(turned, THEME.crosshairZ)).toHaveLength(0)

    const quarter = answer(harness(), "UCS", "_Z", "90")
    quarter.moveTo({ x: 10, y: 10 })
    expect(segmentsIn(quarter, THEME.crosshair)).toHaveLength(2)
    expect(segmentsIn(quarter, THEME.crosshairX)).toHaveLength(0)
  })

  // d01-6, d01-7: a view with no UCS axis turned off the screen's axes —
  // FRONT, a horizontal one — stays flat.
  it("stays flat where every axis lands on a screen axis", () => {
    const front = answer(harness(), "-VIEW", "_FRONT")
    front.moveTo({ x: 10, y: 0, z: 10 })
    expect(segmentsIn(front, THEME.crosshair)).toHaveLength(2)
    for (const tint of tints) expect(segmentsIn(front, tint)).toHaveLength(0)

    const level = answer(harness(), "-VPOINT", "_R", "315", "0")
    level.moveTo({ x: 10, y: 0, z: 10 })
    expect(segmentsIn(level, THEME.crosshair)).toHaveLength(2)
    for (const tint of tints) expect(segmentsIn(level, tint)).toHaveLength(0)
  })

  // d04-3: LINE's first point over a box's front face, the dynamic UCS on
  // it: the arms turn to the face's UCS, Z out of the solid.
  it("turns to the dynamic UCS on a face", () => {
    const cad = answer(
      harness(),
      "BOX",
      "0,0,0",
      "10,10",
      "10",
      "-VPOINT",
      "-1.3,-2.2,1.6",
      "LINE"
    )
    cad.moveTo({ x: 4, y: 0, z: 6 })
    const { a, b } = arm(cad, THEME.crosshairZ)
    const drawn = V.normalize(V.sub(b, a))
    const outward = V.normalize(onScreen(cad, { x: 0, y: -1, z: 0 }))
    expect(drawn.x).toBeCloseTo(outward.x, 6)
    expect(drawn.y).toBeCloseTo(outward.y, 6)
  })
})

function pixelCentre(at: Vec2): Vec2 {
  return { x: Math.round(at.x) + 0.5, y: Math.round(at.y) + 0.5 }
}
