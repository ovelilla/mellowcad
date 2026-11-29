import { LoftOptions, loftBrep } from "../../geometry/lofts"
import type { LoftSection } from "../../geometry/lofts"
import { Entity, EntityId } from "../../domain/entities"
import { loftSectionOf } from "../../domain/loftSections"
import { createSweptSolid } from "../../domain/sweptSolids"
import {
  AddEntitiesCommand,
  ReplaceEntitiesCommand,
} from "../commands/entityCommands"
import type { PromptId } from "../../locales/types"
import type { MessageId } from "../EngineText"
import { ScenePrimitive } from "../../scene/types"
import {
  CommandOption,
  CommandOptionOutcome,
  HeldVariables,
  PointerInput,
  QuestionInput,
  RibbonMacro,
  Tool,
  ToolContext,
  ToolQuestion,
} from "./Tool"
import { withCurrentProperties } from "./currentProperties"
import { ObjectSelector } from "./objectSelection"
import { SweepSettings, sweepSettings } from "./sweepSettings"

type LoftState =
  | { readonly phase: "select" }
  | { readonly phase: "mode" }
  | { readonly phase: "option"; readonly ids: readonly EntityId[] }
  | {
      readonly phase: "erase"
      readonly made: Entity
      readonly used: readonly EntityId[]
    }

/**
 * AutoCAD's LOFT, as 2027's console asks it (loft/l01–l31), in every
 * command language: `Current wire frame density:  ISOLINES=4, Closed
 * profiles creation mode = Solid`, then `Select cross sections in lofting
 * order or [POint/Join multiple edges/MOde]:`, the set in the order picked.
 * An object LOFT takes no curve of is refused as it is found (`Selected
 * cross section is not a valid type.`), and so is one open among closed
 * sections, or closed among open ones (`Cross-section curves must be all
 * open or all closed.`), each said above the count and `n were filtered
 * out` under it (l26, l29, l32–l34). Enter says ` 2 cross sections selected`; with
 * fewer than two `At least two profiles must be selected.` and the command
 * ends (l04). Then `Enter an option [Guides/Path/Cross sections only/
 * Settings] <Cross sections only>:` (34735, MOde hidden), whose Enter or
 * Cross lofts through the sections by LOFTNORMALS and LOFTPARAM
 * (`geometry/lofts.ts`), one solid on the current layer, with current
 * properties; DELOBJ erases the sections (3 at first, l01), keeps them (0)
 * or asks (negative), as EXTRUDE's. A loft the kernel cannot make says
 * AutoCAD's last line of a failed one, `The selected entities are not
 * valid.` (l30, 33622), and ends. One undo step; the rail runs 3D Tools'
 * macro ({@link LoftTool.ribbonMacro}).
 *
 * WHY POint, Join multiple edges, Guides, Path, Settings and SUrface are
 * offered and left unhandled: their words are AutoCAD's prompts', and the
 * options are refused as ones not built are (SWEEP's SUrface). Open
 * sections, which AutoCAD lofts into a surface, LOFTNORMALS 2 to 6 (Normal
 * to and the draft angles) and LOFTPARAM's Close are not built either, nor
 * sections the kernel refuses (`lofts.ts`): each says it cannot, as above.
 */
export class LoftTool implements Tool {
  readonly id = "loft"

  private state: LoftState = { phase: "select" }
  /** Whether the sections a find must match are closed: none yet, null. */
  private closedSet: boolean | null = null
  private readonly selector = new ObjectSelector({
    done: (ctx) => this.closeSet(ctx),
    question: () => "loftSelectOr",
    // An empty set says only this (l27, l29: no count of sections).
    noneFound: "loftTwoProfiles",
    refuse: {
      rejects: (entity) => this.refusal(entity) !== null,
      reason: (entity) => this.refusal(entity) ?? "loftInvalidType",
      begin: (ids, ctx) => this.decide(ids, ctx),
      message: "filteredOut",
    },
  })

  constructor(private readonly settings: SweepSettings = sweepSettings()) {}

  /** 3D Tools' Loft (acad.cuix ID_Loft2): `^C^C^R_loft;`, no MOde answered. */
  ribbonMacro(): RibbonMacro {
    return { command: "LOFT", answers: [] }
  }

  heldVariables(): Partial<HeldVariables> {
    return {
      DELOBJ: {
        read: () => this.settings.delobj,
        write: (value) => {
          this.settings.delobj = value
        },
      },
    }
  }

  onActivate(ctx: ToolContext): void {
    ctx.setCursor("crosshair")
    this.state = { phase: "select" }
    this.closedSet = null
    ctx.report(
      ctx.text.message("sweepDensity", {
        isolines: ctx.document.getSettings().isolines,
      })
    )
    this.selector.start()
    if (this.selector.preselect(ctx)) this.closeSet(ctx)
  }

  onDeactivate(ctx: ToolContext): void {
    this.state = { phase: "select" }
    this.closedSet = null
    this.selector.start()
    ctx.dynamicInput.close()
  }

  question(): PromptId | ToolQuestion {
    switch (this.state.phase) {
      case "select":
        return this.selector.question()
      case "mode":
        return { id: "closedProfilesMode", enter: "closedProfilesSolid" }
      case "option":
        return "loftOption"
      case "erase":
        return "eraseDefiningObjects"
    }
  }

  defaultOption(): string | null {
    if (this.state.phase === "option") return "Cross"
    if (this.state.phase === "erase") return this.settings.erase ? "Yes" : "No"
    return null
  }

  takes(): QuestionInput | null {
    switch (this.state.phase) {
      case "select":
        return this.selector.takes()
      default:
        return "keyword"
    }
  }

  commandOptions(): readonly CommandOption[] {
    switch (this.state.phase) {
      case "select":
        return this.selector.inMode()
          ? this.selector.commandOptions()
          : [
              { id: "POint" },
              { id: "Join" },
              { id: "MOde" },
              ...this.selector.commandOptions(),
            ]
      case "mode":
        return [{ id: "SOlid" }, { id: "SUrface" }]
      case "option":
        return [
          { id: "Guides" },
          { id: "Path" },
          { id: "Cross" },
          { id: "Settings" },
          { id: "MOde", hidden: true },
        ]
      case "erase":
        return [{ id: "Yes" }, { id: "No" }]
    }
  }

  invokeOption(id: string, ctx: ToolContext): CommandOptionOutcome {
    const state = this.state
    switch (state.phase) {
      case "select":
        if (id === "MOde" && !this.selector.inMode()) {
          this.state = { phase: "mode" }
          this.openKeywords(ctx)
          return "continue"
        }
        return this.selector.invokeOption(id, ctx) ? "continue" : "unhandled"
      case "mode":
        if (id !== "SOlid") return "unhandled"
        this.backToSelect(ctx)
        return "continue"
      case "option":
        if (id !== "Cross") return "unhandled"
        return this.loft(state.ids, ctx) === "asked" ? "continue" : "end"
      case "erase":
        if (id !== "Yes" && id !== "No") return "unhandled"
        this.settings.erase = id === "Yes"
        this.finish(state.made, id === "Yes" ? state.used : [], ctx)
        return "end"
    }
  }

  onEnter(ctx: ToolContext): boolean {
    const state = this.state
    switch (state.phase) {
      case "select":
        return this.selector.onEnter(ctx)
      case "mode":
        this.backToSelect(ctx)
        return true
      case "option":
        if (this.loft(state.ids, ctx) !== "asked") ctx.endCommand()
        return true
      case "erase":
        this.finish(state.made, this.settings.erase ? state.used : [], ctx)
        ctx.endCommand()
        return true
    }
  }

  answerTyped(text: string, ctx: ToolContext): boolean {
    return this.state.phase === "select" && this.selector.answerTyped(text, ctx)
  }

  cycleLasso(ctx: ToolContext): boolean {
    return this.state.phase === "select" && this.selector.cycleLasso(ctx)
  }

  wantsSnap(): boolean {
    return this.state.phase === "select" && this.selector.wantsSnap()
  }

  onPointerMove(input: PointerInput, ctx: ToolContext): void {
    if (this.state.phase === "select") this.selector.onPointerMove(input, ctx)
    else ctx.dynamicInput.setPosition(input.screen)
  }

  onPointerDown(input: PointerInput, ctx: ToolContext): void {
    if (this.state.phase === "select") this.selector.onPointerDown(input, ctx)
  }

  onPointerUp(input: PointerInput, ctx: ToolContext): void {
    if (this.state.phase === "select") this.selector.onPointerUp(input, ctx)
  }

  /** The set's rollover while it is picked; nothing previews the solid (**unverified**: the desktop's preview). */
  buildOverlay(ctx: ToolContext): ScenePrimitive[] {
    return this.state.phase === "select" ? this.selector.buildOverlay(ctx) : []
  }

  /**
   * Which kind a find must match: the set's sections', or with none in it
   * the newest section found, which AutoCAD judges the rest by (l26: a line
   * drawn after two circles keeps them out; l32, l33: one drawn before
   * them is kept out).
   */
  private decide(ids: readonly EntityId[], ctx: ToolContext): void {
    const closedOf = (id: EntityId): boolean | null => {
      const entity = ctx.document.get(id)
      const section = entity ? loftSectionOf(entity) : null
      return section === null ? null : section !== "open"
    }
    const held = ctx.selection
      .toArray()
      .map(closedOf)
      .find((closed) => closed !== null)
    if (held !== undefined && held !== null) {
      this.closedSet = held
      return
    }
    const order = new Map(
      ctx.document.getEntities().map((e, i) => [e.id, i] as const)
    )
    const newest = [...ids]
      .filter((id) => closedOf(id) !== null)
      .sort((a, b) => (order.get(b) ?? 0) - (order.get(a) ?? 0))[0]
    this.closedSet = newest === undefined ? null : closedOf(newest)
  }

  /** Why `entity` cannot join the set: no section at all, or open against closed ones; null when it can. */
  private refusal(entity: Entity): MessageId | null {
    const section = loftSectionOf(entity)
    if (section === null) return "loftInvalidType"
    if (this.closedSet === null) return null
    return (section !== "open") === this.closedSet ? null : "loftOpenOrClosed"
  }

  private backToSelect(ctx: ToolContext): void {
    this.state = { phase: "select" }
    ctx.dynamicInput.close()
    ctx.requestRender()
  }

  /** The set closed, in the order picked (l04: one section ends the command). */
  private closeSet(ctx: ToolContext): void {
    const ids = ctx.selection.toArray()
    ctx.selection.clear()
    this.closedSet = null
    ctx.report(ctx.text.message("loftSelected", { count: ids.length }))
    if (ids.length < 2) {
      ctx.report(ctx.text.message("loftTwoProfiles"), "error")
      ctx.endCommand()
      return
    }
    this.state = { phase: "option", ids }
    this.openKeywords(ctx)
  }

  /**
   * The solid through the sections, by the drawing's LOFTNORMALS and
   * LOFTPARAM: made, DELOBJ's question asked, or said it cannot be.
   */
  private loft(
    ids: readonly EntityId[],
    ctx: ToolContext
  ): "made" | "asked" | "failed" {
    const settings = ctx.document.getSettings()
    const sections: LoftSection[] = []
    for (const id of ids) {
      const entity = ctx.document.get(id)
      const section = entity ? loftSectionOf(entity) : null
      if (section && section !== "open" && section !== "later") {
        sections.push(section)
      }
    }
    const param = settings.loftParam
    const law =
      settings.loftNormals === 0
        ? "ruled"
        : settings.loftNormals === 1
          ? "smooth"
          : null
    const options: LoftOptions | null =
      law && (param & 8) === 0
        ? {
            law,
            noTwist: (param & 1) !== 0,
            alignDirection: (param & 2) !== 0,
            simplify: (param & 4) !== 0,
          }
        : null
    const made =
      options && sections.length === ids.length
        ? loftBrep(sections, options)
        : null
    if (!made?.brep) {
      this.state = { phase: "select" }
      ctx.dynamicInput.close()
      ctx.report(ctx.text.message("loftInvalid"), "error")
      return "failed"
    }
    const solid = withCurrentProperties(
      createSweptSolid(
        made.brep,
        { kind: "loft", sections: ids.length },
        ctx.document.getCurrentLayerId()
      ),
      ctx
    )
    const used = this.settings.delobj === 0 ? [] : [...ids]
    if (this.settings.delobj < 0) {
      this.state = { phase: "erase", made: solid, used }
      this.openKeywords(ctx)
      return "asked"
    }
    this.finish(solid, used, ctx)
    return "made"
  }

  private finish(
    made: Entity,
    erase: readonly EntityId[],
    ctx: ToolContext
  ): void {
    this.state = { phase: "select" }
    ctx.dynamicInput.close()
    ctx.execute(
      erase.length > 0
        ? new ReplaceEntitiesCommand(erase, [made])
        : new AddEntitiesCommand([made])
    )
  }

  private openKeywords(ctx: ToolContext): void {
    ctx.dynamicInput.open({ fields: [], commit: () => {} })
    ctx.requestRender()
  }
}
