import type { AppLocale } from "@/i18n/routing"
import ar from "@/messages/ar.json"
import en from "@/messages/en.json"
import es from "@/messages/es.json"
import fr from "@/messages/fr.json"
import it from "@/messages/it.json"
import de from "@/messages/de.json"
import ru from "@/messages/ru.json"
import pl from "@/messages/pl.json"
import cs from "@/messages/cs.json"
import hu from "@/messages/hu.json"
import ja from "@/messages/ja.json"
import ko from "@/messages/ko.json"
import zhCN from "@/messages/zh-CN.json"
import zhTW from "@/messages/zh-TW.json"
import vi from "@/messages/vi.json"
import id from "@/messages/id.json"
import tr from "@/messages/tr.json"
import th from "@/messages/th.json"
import he from "@/messages/he.json"
import el from "@/messages/el.json"
import ro from "@/messages/ro.json"
import ptBR from "@/messages/pt-BR.json"

import { DIAGRAMS, type FigureSpec } from "./figures"

type Words = Readonly<Record<string, string>>
type Catalog = { readonly LocalFirst?: Words }

const CATALOGS: Readonly<Record<AppLocale, Catalog>> = {
  en,
  es,
  ar,
  "pt-BR": ptBR,
  fr,
  it,
  de,
  ru,
  pl,
  cs,
  hu,
  ja,
  ko,
  "zh-CN": zhCN,
  "zh-TW": zhTW,
  vi,
  id,
  tr,
  th,
  he,
  el,
  ro,
}

/** The diagrams as a language's messages word them, keyed `name.locale`. */
export function diagramsIn(locale: AppLocale): Record<string, FigureSpec> {
  const catalog = CATALOGS[locale]
  const local: Words = { ...en.LocalFirst, ...catalog.LocalFirst }
  return {
    [`localFirst.${locale}`]: DIAGRAMS.localFirst({
      editor: local.diagramEditor,
      browser: local.diagramBrowser,
      file: local.diagramFile,
      device: local.diagramDevice,
      autosave: local.diagramAutosave,
    }),
  }
}

/** The English diagrams under their plain names, as the transcripts list them. */
export function englishDiagrams(): Record<string, FigureSpec> {
  const figures = diagramsIn("en")
  return {
    localFirst: figures["localFirst.en"],
  }
}
