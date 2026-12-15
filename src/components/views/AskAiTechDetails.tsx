import Link from 'next/link'
import { BulletList, Section } from '@/components/ui/primitives'
import type { LocaleCode } from '@/content/types'
import { getAskContent } from '@/lib/ask'
import { localePath } from '@/lib/i18n'
import { routes } from '@/lib/routes'

/** Ask AI の構成・上限・安全対策の説明。本サイトの紹介ページの一部として表示する。 */
export function AskAiTechDetails({ locale }: { locale: LocaleCode }) {
  const { detail } = getAskContent(locale)

  return (
    <div id="ask-ai" className="scroll-mt-20 border-t border-line-strong pt-8">
      <h2 className="text-2xl font-semibold text-ink">{detail.title}</h2>
      <p className="mt-3 max-w-3xl text-muted">{detail.lead}</p>
      <p className="mt-2">
        <Link
          href={localePath(locale, routes.assistant)}
          className="inline-flex min-h-11 items-center font-medium text-ink underline underline-offset-4"
        >
          {detail.tryIt}
        </Link>
      </p>
      {detail.sections.map((section) => (
        <Section key={section.id} id={section.id} title={section.title}>
          {section.lead ? <p className="mb-4 max-w-3xl text-muted">{section.lead}</p> : null}
          {section.pairs ? (
            <dl className="grid gap-x-8 sm:grid-cols-2">
              {section.pairs.map((pair) => (
                <div key={pair.term} className="border-b border-line py-3">
                  <dt className="font-semibold text-ink">{pair.term}</dt>
                  <dd className="mt-1 text-ink-soft">{pair.detail}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          {section.steps ? (
            <ol className="max-w-3xl list-decimal space-y-2 pl-5 text-ink-soft">
              {section.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          ) : null}
          {section.items ? <BulletList items={section.items} /> : null}
          {section.code ? (
            <pre className="mt-4 overflow-x-auto border border-line bg-surface-sunken p-4 font-mono text-sm text-ink-soft">
              <code>{section.code}</code>
            </pre>
          ) : null}
        </Section>
      ))}
    </div>
  )
}
