/**
 * The sections of the docs' "Differences from AutoCAD" page, in its order,
 * each tied to where the repository already says why: a `WHY` at the code or
 * the command's coverage entry. `docs:check` finds every quote in its file
 * (whitespace aside) and the same sections in every language, so a deviation
 * lifted, or its reason rewritten, fails the page until it is told.
 */

export interface DifferenceSource {
  readonly file: string
  /** Words of that file, as written there. */
  readonly quote: string
}

export const DIFFERENCES: readonly {
  readonly id: string
  readonly sources: readonly DifferenceSource[]
}[] = [
  {
    id: "one-drawing",
    sources: [
      {
        file: "docs/coverage/clipboard-and-files.md",
        quote:
          "AutoCAD opens the new drawing in a tab of its own and keeps the old one open; there is one drawing here",
      },
    ],
  },
  {
    id: "saving",
    sources: [
      {
        file: "docs/coverage/clipboard-and-files.md",
        quote:
          "QSAVE writes the same download at once, since nothing here keeps the drawing's name",
      },
      {
        file: "docs/coverage/clipboard-and-files.md",
        quote: "WHY: a download goes where the browser puts it",
      },
      {
        file: "docs/coverage/clipboard-and-files.md",
        quote: "transparent autosave behind the `DrawingStore` port (this device's localStorage)",
      },
    ],
  },
  {
    id: "browser-keys",
    sources: [
      {
        file: "cad/application/CadRuntime.ts",
        quote: "AutoCAD toggles it with Ctrl+W, which browsers reserve",
      },
      {
        file: "docs/coverage/clipboard-and-files.md",
        quote: "Ctrl+N (the browser keeps it for a new window)",
      },
    ],
  },
  {
    id: "dynamic-input",
    sources: [
      {
        file: "cad/application/CadRuntime.ts",
        quote: "F12 is not taken: dynamic input cannot be turned off here",
      },
    ],
  },
  {
    id: "model-space",
    sources: [
      {
        file: "docs/coverage/properties.md",
        quote:
          "LWDISPLAY starts on, where AutoCAD's starts at 0 (p204) — WHY: with no layouts or plotting here, the screen is the only place a lineweight shows",
      },
      {
        file: "docs/coverage/workspace.md",
        quote:
          'WHY MODEL is a label: in model space the button "display[s] the most recently accessed layout", and there are no layouts',
      },
    ],
  },
  {
    id: "dialogs",
    sources: [
      {
        file: "docs/coverage/properties.md",
        quote: "-COLOR, which COLOR runs too (WHY: the Select Color dialog does not exist)",
      },
      {
        file: "docs/coverage/properties.md",
        quote:
          "-LWEIGHT, which LWEIGHT runs too (WHY: the Lineweight Settings dialog does not exist)",
      },
      {
        file: "docs/coverage/properties.md",
        quote: "-LINETYPE, which LINETYPE runs too (WHY: the Linetype Manager does not exist)",
      },
    ],
  },
  {
    id: "linetypes",
    sources: [
      {
        file: "docs/coverage/properties.md",
        quote:
          "where AutoCAD's new drawing holds Continuous alone (p221) — WHY (at `LINETYPES`): the drop-downs here have no Other… and there is no Linetype Manager to load one from",
      },
    ],
  },
  {
    id: "coordinates",
    sources: [
      {
        file: "docs/coverage/drafting-aids.md",
        quote: "WHY shown by default: AutoCAD has hidden them since 2015",
      },
    ],
  },
  {
    id: "arabic",
    sources: [
      { file: "docs/i18n/ar.md", quote: "there is no Arabic AutoCAD" },
      {
        file: "docs/i18n/ar.md",
        quote:
          "a Ctrl shortcut is read by its physical key (`e.code`) when the layout sends a letter that is not latin",
      },
    ],
  },
  {
    id: "japanese",
    sources: [
      {
        file: "docs/i18n/ja.md",
        quote:
          "**The prompts are English** where Japanese AutoCAD words them in Japanese",
      },
    ],
  },
  {
    id: "korean",
    sources: [
      {
        file: "docs/i18n/ko.md",
        quote:
          "**The prompts are English** where Korean AutoCAD words them in Korean",
      },
    ],
  },
  {
    id: "chinese",
    sources: [
      {
        file: "docs/i18n/zh-CN.md",
        quote:
          "**The prompts are English** where Chinese AutoCAD words them in Chinese",
      },
    ],
  },
  {
    id: "traditional-chinese",
    sources: [
      {
        file: "docs/i18n/zh-TW.md",
        quote:
          "**The prompts are English** where Taiwanese AutoCAD words them in Traditional Chinese",
      },
    ],
  },
  {
    id: "vietnamese",
    sources: [
      { file: "docs/i18n/vi.md", quote: "there is no Vietnamese AutoCAD" },
      {
        file: "docs/i18n/vi.md",
        quote: "the courses tell their readers to switch it to English first",
      },
    ],
  },
  {
    id: "indonesian",
    sources: [
      { file: "docs/i18n/id.md", quote: "there is no Indonesian AutoCAD" },
      {
        file: "docs/i18n/id.md",
        quote: "where the courses keep a tool's English name, the label keeps it",
      },
    ],
  },
  {
    id: "turkish",
    sources: [
      { file: "docs/i18n/tr.md", quote: "there is no Turkish AutoCAD" },
      {
        file: "docs/i18n/tr.md",
        quote: "typed with `İ` or `ı` is read as with `I`, in every language",
      },
    ],
  },
  {
    id: "thai",
    sources: [
      { file: "docs/i18n/th.md", quote: "there is no Thai AutoCAD" },
      {
        file: "docs/i18n/th.md",
        quote:
          "Thai users switch to the English layout with the grave key, in AutoCAD too",
      },
    ],
  },
  {
    id: "hebrew",
    sources: [
      { file: "docs/i18n/he.md", quote: "there is no Hebrew AutoCAD" },
      {
        file: "docs/i18n/he.md",
        quote:
          "Israeli users switch to the English layout with Alt+Shift, in AutoCAD too",
      },
    ],
  },
  {
    id: "greek",
    sources: [
      { file: "docs/i18n/el.md", quote: "there is no Greek AutoCAD" },
      {
        file: "docs/i18n/el.md",
        quote:
          "Greek users switch to the English layout with Alt+Shift, in AutoCAD too",
      },
    ],
  },
  {
    id: "romanian",
    sources: [
      { file: "docs/i18n/ro.md", quote: "there is no Romanian AutoCAD" },
      {
        file: "docs/i18n/ro.md",
        quote: "a Romanian layout types a command's latin letters as they are",
      },
    ],
  },
]

/** The page whose sections these are. */
export const DIFFERENCES_PAGE = "differences"
