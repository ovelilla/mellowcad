import Link from "next/link"
import type { ReactNode } from "react"
import { getFormatter, getLocale, getTranslations } from "next-intl/server"

import { engineText } from "@mellowcad/engine"
import { COMMAND_GROUPS } from "@/content/commands"
import { loadEngineLocale } from "@/i18n/engine"
import { type AppLocale, DIRECTION } from "@/i18n/routing"
import { localePath } from "@/i18n/navigation"
import { sitePaths } from "@/i18n/site-paths"
import { commandPagePath, commandPageIds } from "@/lib/docs/command-pages"
import { commandsByGroup, productFacts } from "@/lib/facts"
import { pageEngineLocale } from "@/lib/plot"

import { ForwardArrow } from "./forward-arrow"
import { SectionHeading } from "./section-heading"

/** The command the languages line names, by its global name. */
const OFFSET = "OFFSET"

/** A command's name in a sentence, in its own command language. */
function CommandName({
  lang,
  children,
}: {
  lang: string
  children: ReactNode
}) {
  return (
    <span dir="ltr" lang={lang} className="font-mono text-sm text-fg">
      {children}
    </span>
  )
}

export async function CommandsSection() {
  const t = await getTranslations("Commands")
  const groups = await getTranslations("Groups")
  const common = await getTranslations("Common")
  const format = await getFormatter()
  const locale = await getLocale()
  const paths = await sitePaths()
  const engine = await pageEngineLocale()
  const facts = productFacts(engine)
  const text = engineText(engine)
  const byGroup = commandsByGroup(engine)
  // A cap's direction and language, only where they are not the page's: each
  // is written once per command in the HTML and again in the payload, and on
  // a left-to-right page in its own command language both are the page's
  // (/fr's first load passed its budget: docs/i18n/he.md, "Going live").
  // WHY no key at all where it would be undefined: the payload writes an
  // undefined prop as "$undefined", once per cap.
  const capAttributes = {
    ...(DIRECTION[locale as AppLocale] === "rtl" && { dir: "ltr" }),
    ...(text.commandTag !== locale && { lang: text.commandTag }),
  }
  // A command with a page of its own links to it; read when the site is
  // built, as F1 reads them in the editor.
  const pages = new Set(commandPageIds(/*turbopackIgnore: true*/ process.cwd()))
  // OFFSET as each command language names it: the engine's own words.
  const [
    english,
    spanish,
    portuguese,
    french,
    german,
    russian,
    polish,
    czech,
    hungarian,
  ] = await Promise.all(
    (["en", "es", "pt-BR", "fr", "de", "ru", "pl", "cs", "hu"] as const).map(
      async (tag) =>
        engineText(await loadEngineLocale(tag)).commandNames(OFFSET)[0]
    )
  )

  return (
    <section
      aria-labelledby="commands-title"
      id="commands"
      className="defer mx-auto flex w-full max-w-[1200px] flex-col gap-8 px-4 py-10 sm:px-6"
    >
      <SectionHeading
        id="commands-title"
        label={t("label")}
        title={t("title")}
        lead={t("lead")}
      />

      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <p className="data-mono text-fg-subtle">
            {t("count", { commands: facts.commands, aliases: facts.aliases })}
          </p>
          <Link
            href={paths.commands}
            prefetch={false}
            className="text-sm font-medium underline-link"
          >
            {t("reference")}
            <span aria-hidden="true">
              &nbsp;
              <ForwardArrow />
            </span>
          </Link>
        </div>
        <div
          role="group"
          aria-label={t("boardLabel")}
          className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-3"
        >
          {COMMAND_GROUPS.map((group) => (
            <div key={group} className="flex flex-col gap-3 bg-bg p-4">
              <h3 className="label-mono">{groups(group)}</h3>
              {/* Under md a group shows its first eight commands, the
                  reference has them all: one rule on the list, where a class
                  on each command weighed on every landing. */}
              <ul className="flex flex-wrap gap-1 max-md:[&>li:nth-child(n+9)]:hidden">
                {byGroup[group].map((command) => {
                  // The key and the name are on the cap; the tooltip adds
                  // whatever else types the same command.
                  const also = command.aliases.filter(
                    (alias) => alias !== command.key
                  )
                  const aliases =
                    also.length > 0 &&
                    ` · ${t("also", {
                      aliases: format.list(also, {
                        type: "unit",
                        style: "short",
                      }),
                    })}`
                  const cap = (
                    // A key cap of the command language: left to right, or
                    // -MTEXT reads MTEXT- in a right-to-left page. Styled by
                    // its place in the item (`.tip`, marketing.css), as a
                    // class on each cap weighed on every landing.
                    <span {...capAttributes}>
                      <span>{command.key}</span>
                      {command.key !== command.name && (
                        <span>{command.name}</span>
                      )}
                    </span>
                  )
                  return (
                    <li key={command.name} className="tip">
                      {pages.has(command.id) ? (
                        <Link
                          href={localePath(locale, commandPagePath(command.id))}
                          prefetch={false}
                        >
                          {cap}
                        </Link>
                      ) : (
                        cap
                      )}
                      {/* Read by a screen reader after the cap, as shown on
                          hover: one copy of each description, where a second,
                          hidden one weighed on every landing (/fr's first
                          load sat at its budget). */}
                      <span role="tooltip">
                        <span className="sr-only">
                          {common("labelSeparator")}
                        </span>
                        {command.description}
                        {aliases}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2 text-sm">
        <p className="text-fg-muted">
          {t.rich("languages", {
            english,
            spanish,
            portuguese,
            french,
            german,
            russian,
            polish,
            czech,
            hungarian,
            global: `_${OFFSET}`,
            en: (chunks) => <CommandName lang="en">{chunks}</CommandName>,
            es: (chunks) => <CommandName lang="es">{chunks}</CommandName>,
            pt: (chunks) => <CommandName lang="pt-BR">{chunks}</CommandName>,
            fr: (chunks) => <CommandName lang="fr">{chunks}</CommandName>,
            de: (chunks) => <CommandName lang="de">{chunks}</CommandName>,
            ru: (chunks) => <CommandName lang="ru">{chunks}</CommandName>,
            pl: (chunks) => <CommandName lang="pl">{chunks}</CommandName>,
            cs: (chunks) => <CommandName lang="cs">{chunks}</CommandName>,
            hu: (chunks) => <CommandName lang="hu">{chunks}</CommandName>,
            all: (chunks) => <CommandName lang="en">{chunks}</CommandName>,
          })}
        </p>
        <p className="text-fg-subtle">{t("linked")}</p>
      </div>
    </section>
  )
}
