import type { EngineLocale } from "@mellowcad/engine"

import type { AppLocale } from "./routing"

/**
 * The engine's catalog for each page language, one chunk apiece, loaded only
 * where that language is drawn — the build's figures, the editor, the live
 * sketch. English is built into the engine; a language without a catalog yet
 * draws in English.
 */
const ENGINE_LOCALES: Partial<Record<AppLocale, () => Promise<EngineLocale>>> =
  {
    es: () =>
      import("@mellowcad/engine/locales/es").then((module) => module.es),
    // WHY interface only: there is no Arabic AutoCAD, and whoever drafts in
    // Arabic works in the English one, so Arabic's command language is the
    // global one (docs/i18n/ar.md).
    ar: () =>
      import("@mellowcad/engine/locales/ar").then((module) => module.ar),
    "pt-BR": () =>
      import("@mellowcad/engine/locales/pt-BR").then((module) => module.ptBR),
    fr: () =>
      import("@mellowcad/engine/locales/fr").then((module) => module.fr),
    it: () =>
      import("@mellowcad/engine/locales/it").then((module) => module.it),
    de: () =>
      import("@mellowcad/engine/locales/de").then((module) => module.de),
    ru: () =>
      import("@mellowcad/engine/locales/ru").then((module) => module.ru),
    pl: () =>
      import("@mellowcad/engine/locales/pl").then((module) => module.pl),
    cs: () =>
      import("@mellowcad/engine/locales/cs").then((module) => module.cs),
    hu: () =>
      import("@mellowcad/engine/locales/hu").then((module) => module.hu),
    // WHY interface only: Japanese AutoCAD keeps the global names, aliases
    // and keyword letters and words only its prompts, which are not copied
    // yet, so its command language is the global one (docs/i18n/ja.md).
    ja: () =>
      import("@mellowcad/engine/locales/ja").then((module) => module.ja),
    // WHY interface only: Japanese's reason, Korean AutoCAD's too
    // (docs/i18n/ko.md).
    ko: () =>
      import("@mellowcad/engine/locales/ko").then((module) => module.ko),
    // WHY interface only: Japanese's reason, Chinese AutoCAD's too
    // (docs/i18n/zh-CN.md).
    "zh-CN": () =>
      import("@mellowcad/engine/locales/zh-CN").then((module) => module.zhCN),
    // WHY interface only: Japanese's reason, Taiwanese AutoCAD's too
    // (docs/i18n/zh-TW.md).
    "zh-TW": () =>
      import("@mellowcad/engine/locales/zh-TW").then((module) => module.zhTW),
    // WHY interface only: Arabic's reason, there is no Vietnamese AutoCAD
    // either (docs/i18n/vi.md).
    vi: () =>
      import("@mellowcad/engine/locales/vi").then((module) => module.vi),
    // WHY interface only: Arabic's reason, there is no Indonesian AutoCAD
    // either (docs/i18n/id.md).
    id: () =>
      import("@mellowcad/engine/locales/id").then((module) => module.id),
    // WHY interface only: Arabic's reason, there is no Turkish AutoCAD
    // either (docs/i18n/tr.md).
    tr: () =>
      import("@mellowcad/engine/locales/tr").then((module) => module.tr),
    // WHY interface only: Arabic's reason, there is no Thai AutoCAD either
    // (docs/i18n/th.md).
    th: () =>
      import("@mellowcad/engine/locales/th").then((module) => module.th),
    // WHY interface only: Arabic's reason, there is no Hebrew AutoCAD either
    // (docs/i18n/he.md).
    he: () =>
      import("@mellowcad/engine/locales/he").then((module) => module.he),
    // WHY interface only: Arabic's reason, there is no Greek AutoCAD either
    // (docs/i18n/el.md).
    el: () =>
      import("@mellowcad/engine/locales/el").then((module) => module.el),
    // WHY interface only: Arabic's reason, there is no Romanian AutoCAD either
    // (docs/i18n/ro.md).
    ro: () =>
      import("@mellowcad/engine/locales/ro").then((module) => module.ro),
  }

export async function loadEngineLocale(
  locale: AppLocale
): Promise<EngineLocale | undefined> {
  return ENGINE_LOCALES[locale]?.()
}
