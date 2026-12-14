"use client"

import { useState, type ReactElement, type ReactNode } from "react"
import { Dialog } from "@base-ui/react/dialog"

import {
  LOFT_NORMALS_TO,
  loftSettingsEnabled,
  type CadEngine,
  type LoftContinuity,
  type LoftSettings,
  type LoftSettingsDialog as LoftSettingsShown,
  type LoftSurfaceControl,
} from "@mellowcad/engine"
import type { EditorState } from "@mellowcad/react"
import { Button } from "./ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select"
import { usePortalContainer } from "./ui/portal-container"
import { useEditorText } from "./editor-text"
import { cn } from "./utils"

/** The continuity lists' entries, AutoCAD's words in every language. */
const CONTINUITIES: readonly LoftContinuity[] = ["G0", "G1", "G2"]

const NORMAL_NAMES = {
  start: "normalStart",
  end: "normalEnd",
  both: "normalBoth",
  all: "normalAll",
} as const

/** The fields that take a number: an angle or a magnitude. */
type NumberField =
  | "startAngle"
  | "endAngle"
  | "startMagnitude"
  | "endMagnitude"
  | "startBulge"
  | "endBulge"

const ANGLES: ReadonlySet<NumberField> = new Set(["startAngle", "endAngle"])

/** A number as a field shows it: plain digits, never String()'s exponent (`1e-7`), which {@link decimal} refuses. */
function plain(value: number): string {
  const text = String(value)
  return /e/i.test(text) ? value.toFixed(20).replace(/\.?0+$/, "") : text
}

/** A plain decimal, never what Number() also takes (`0x10`, `1e3`); a sign kept to be refused. */
function decimal(text: string): number {
  const typed = text.trim().replace(",", ".")
  return /^[-+]?(\d+\.?\d*|\.\d+)$/.test(typed) ? Number(typed) : NaN
}

/**
 * AutoCAD's Loft Settings dialog (LOFT's Settings, desktop loft/d01): Surface
 * control at cross sections — Ruled, Smooth Fit with each end's continuity
 * and bulge magnitude, Normal to with its list, Draft angles with each end's
 * angle and magnitude — and Close surface or solid with Periodic under it.
 * It opens on the drawing's variables; OK lofts with what it holds and
 * writes none of them; Cancel and Escape go back to LOFT's options. A field
 * left negative or not a number says AutoCAD's message as it loses focus
 * (an angle 9020, a magnitude 9018) and OK waits; an angle past a turn is
 * brought into it and shown at AUPREC (400 shows 40). WHY no Help button: no
 * host page answers it yet.
 */
export function LoftSettingsDialog({
  engine,
  state,
}: {
  engine: CadEngine
  state: EditorState
}): ReactElement {
  const portal = usePortalContainer()
  const shown = state.loftSettingsDialog
  const cancel = () => engine.answerLoftSettings(null)
  return (
    <Dialog.Root
      open={shown !== null}
      onOpenChange={(open) => {
        if (!open) cancel()
      }}
      onOpenChangeComplete={(open) => {
        if (!open) engine.focusSurface()
      }}
    >
      <Dialog.Portal container={portal}>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-background/60" />
        {/* aria-modal: the engine leaves a modal dialog's keys to it. */}
        <Dialog.Popup
          aria-modal="true"
          finalFocus={false}
          className="fixed inset-0 z-50 m-auto h-fit w-96 rounded-lg border bg-card p-3 text-popover-foreground shadow-lg outline-none"
        >
          {shown && (
            <LoftSettingsForm
              shown={shown}
              onOk={(choice) => engine.answerLoftSettings(choice)}
            />
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

function LoftSettingsForm({
  shown,
  onOk,
}: {
  shown: LoftSettingsShown
  onOk: (choice: LoftSettings) => void
}) {
  const t = useEditorText("LoftSettings")
  const [settings, setSettings] = useState(shown.settings)
  const angleText = (degrees: number) => degrees.toFixed(shown.anglePrecision)
  const [texts, setTexts] = useState<Record<NumberField, string>>({
    startAngle: angleText(shown.settings.startAngle),
    endAngle: angleText(shown.settings.endAngle),
    startMagnitude: plain(shown.settings.startMagnitude),
    endMagnitude: plain(shown.settings.endMagnitude),
    startBulge: plain(shown.settings.startBulge),
    endBulge: plain(shown.settings.endBulge),
  })
  const [invalid, setInvalid] = useState<NumberField | null>(null)
  const enabled = loftSettingsEnabled(shown, settings)
  const set = (patch: Partial<LoftSettings>) =>
    setSettings((was) => ({ ...was, ...patch }))

  /** A field read as it loses focus: kept, refused, or an angle brought into a turn. */
  const settle = (field: NumberField): boolean => {
    const value = decimal(texts[field])
    if (!Number.isFinite(value) || value < 0) {
      setInvalid(field)
      return false
    }
    const kept = ANGLES.has(field) ? value % 360 : value
    if (ANGLES.has(field)) {
      setTexts((was) => ({ ...was, [field]: angleText(kept) }))
    }
    set({ [field]: kept })
    if (invalid === field) setInvalid(null)
    return true
  }

  const numberField = (field: NumberField, active: boolean) => (
    <label className="flex flex-col gap-1">
      <span className={cn(!active && "text-muted-foreground")}>{t(field)}</span>
      <input
        type="text"
        inputMode="decimal"
        dir="ltr"
        autoComplete="off"
        spellCheck={false}
        disabled={!active}
        value={texts[field]}
        aria-invalid={invalid === field}
        onChange={(event) =>
          setTexts((was) => ({ ...was, [field]: event.target.value }))
        }
        onBlur={() => settle(field)}
        className={cn(
          "h-7 w-full rounded-md border bg-background px-2 text-end font-mono disabled:opacity-50",
          invalid === field && "border-destructive"
        )}
      />
    </label>
  )

  const continuity = (end: "start" | "end", active: boolean) => {
    const key = end === "start" ? "startContinuity" : "endContinuity"
    return (
      <div className="flex flex-col gap-1">
        <span className={cn(!active && "text-muted-foreground")}>{t(key)}</span>
        <Select
          items={Object.fromEntries(CONTINUITIES.map((c) => [c, c]))}
          value={settings[key]}
          disabled={!active}
          onValueChange={(value) => {
            if (value != null) set({ [key]: value as LoftContinuity })
          }}
        >
          <SelectTrigger aria-label={t(key)} className="w-full font-mono">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {CONTINUITIES.map((c) => (
              <SelectItem key={c} value={c} className="font-mono">
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    )
  }

  const surface = (
    value: LoftSurfaceControl,
    label: string,
    active = true,
    children?: ReactNode
  ) => (
    <div>
      <label
        className={cn(
          "flex h-7 items-center gap-2",
          !active && "text-muted-foreground"
        )}
      >
        <input
          type="radio"
          name="loft-surface"
          disabled={!active}
          checked={settings.surface === value}
          onChange={() => set({ surface: value })}
        />
        {label}
      </label>
      {children && (
        <div className="ms-6 grid grid-cols-2 gap-2">{children}</div>
      )}
    </div>
  )

  const normals = Object.fromEntries(
    LOFT_NORMALS_TO.map((entry) => [entry, t(NORMAL_NAMES[entry])])
  )
  const refusal =
    invalid === null
      ? null
      : ANGLES.has(invalid)
        ? t("invalidAngle")
        : t("invalidMagnitude")

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        // Only the fields that take input: one left refused and then
        // greyed by another choice holds nothing OK reads.
        const fields = (Object.keys(texts) as NumberField[]).filter((field) =>
          ANGLES.has(field) || field.endsWith("Magnitude")
            ? enabled.draft
            : field === "startBulge"
              ? enabled.startBulge
              : enabled.endBulge
        )
        // WHY read again: Enter submits from a field never left, whose
        // value no blur has settled.
        const read: Partial<Record<NumberField, number>> = {}
        for (const field of fields) {
          const value = decimal(texts[field])
          if (!Number.isFinite(value) || value < 0) {
            setInvalid(field)
            return
          }
          read[field] = ANGLES.has(field) ? value % 360 : value
        }
        // Close and Periodic as shown: unchecked wherever they cannot be
        // chosen. LOFTPARAM's Close under Normal to or with two sections
        // opens unticked and greyed, and OK lofts it open (desktop loft/d03).
        onOk({
          ...settings,
          ...read,
          close: enabled.close && settings.close,
          periodic: enabled.periodic && settings.periodic,
        })
      }}
    >
      <Dialog.Title className="mb-3 text-title">{t("title")}</Dialog.Title>
      <fieldset className="flex flex-col gap-2 rounded-md border p-2">
        <legend className="px-1 text-muted-foreground">
          {t("surfaceControl")}
        </legend>
        {surface("ruled", t("ruled"))}
        {surface(
          "smooth",
          t("smoothFit"),
          true,
          <>
            {continuity("start", enabled.startTip)}
            {numberField("startBulge", enabled.startBulge)}
            {continuity("end", enabled.endTip)}
            {numberField("endBulge", enabled.endBulge)}
          </>
        )}
        {surface("normal", t("normalTo"), enabled.endsShaped)}
        <div className="ms-6">
          <Select
            items={normals}
            value={settings.normalTo}
            disabled={!enabled.normalTo}
            onValueChange={(value) => {
              if (value != null) {
                set({ normalTo: value as LoftSettings["normalTo"] })
              }
            }}
          >
            <SelectTrigger aria-label={t("normalTo")} className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {LOFT_NORMALS_TO.map((entry) => (
                <SelectItem key={entry} value={entry}>
                  {normals[entry]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {surface(
          "draft",
          t("draftAngles"),
          enabled.endsShaped,
          <>
            {numberField("startAngle", enabled.draft)}
            {numberField("startMagnitude", enabled.draft)}
            {numberField("endAngle", enabled.draft)}
            {numberField("endMagnitude", enabled.draft)}
          </>
        )}
      </fieldset>
      <label
        className={cn(
          "mt-2 flex h-7 items-center gap-2",
          !enabled.close && "text-muted-foreground"
        )}
      >
        <input
          type="checkbox"
          disabled={!enabled.close}
          checked={enabled.close && settings.close}
          // WHY Periodic checked with it: the desktop's dialog ticks it as
          // Close is checked (d01).
          onChange={(event) =>
            set(
              event.target.checked
                ? { close: true, periodic: true }
                : { close: false }
            )
          }
        />
        {t("close")}
      </label>
      <label
        className={cn(
          "ms-6 flex h-7 items-center gap-2",
          !enabled.periodic && "text-muted-foreground"
        )}
      >
        <input
          type="checkbox"
          disabled={!enabled.periodic}
          // Unchecked while it cannot be chosen, as the desktop shows it.
          checked={enabled.periodic && settings.periodic}
          onChange={(event) => set({ periodic: event.target.checked })}
        />
        {t("periodic")}
      </label>
      {refusal && (
        <p role="alert" className="mt-2 text-destructive">
          {refusal}
        </p>
      )}
      <div className="mt-4 flex justify-end gap-2">
        <Button type="submit" variant="outline">
          {t("ok")}
        </Button>
        <Dialog.Close
          render={
            <Button type="button" variant="outline">
              {t("cancel")}
            </Button>
          }
        />
      </div>
    </form>
  )
}
