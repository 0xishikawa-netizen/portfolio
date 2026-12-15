import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PerchCat } from '@/components/cat/PerchCat'
import { Icon } from '@/components/ui/Icon'
import { MetricList } from '@/components/ui/MetricList'
import {
  BulletList,
  PageBody,
  PageHeader,
  Section,
  StatusBadge,
  TagList,
} from '@/components/ui/primitives'
import { CaseStudyVisual } from '@/components/visuals/CaseStudyVisual'
import { projectRepositories } from '@/content/site'
import type { CaseStudyKind, CaseStudySection, LocaleCode } from '@/content/types'
import { getContent, localePath } from '@/lib/i18n'
import { caseStudyPath, routes } from '@/lib/routes'
import { AskAiTechDetails } from './AskAiTechDetails'

const LIST_KEYS = [
  'challenge',
  'role',
  'approach',
  'implementation',
  'results',
  'learnings',
] as const satisfies readonly (keyof CaseStudySection)[]

/** このサイト自身の紹介ページには、Ask AI の技術詳細を続けて載せる。 */
const PORTFOLIO_SLUG = 'portfolio'

export function CaseStudyPage({
  locale,
  kind,
  slug,
}: {
  locale: LocaleCode
  kind: CaseStudyKind
  slug: string
}) {
  const content = getContent(locale)
  const siblings = content.caseStudies.filter((study) => study.kind === kind)
  const index = siblings.findIndex((study) => study.slug === slug)
  const study = siblings[index]
  if (!study) notFound()

  const next = siblings[(index + 1) % siblings.length]
  const { ui } = content
  const repository = projectRepositories[slug]
  // 結果を示す比較は概要の直後、構成や流れの図は方針の後に置く。
  const visualSection = study.visual === 'performance' ? 'overview' : 'approach'
  const visual = study.visual ? (
    <div className="mt-8">
      <CaseStudyVisual visual={study.visual} visuals={content.visuals} />
    </div>
  ) : null
  const parent =
    kind === 'work'
      ? { href: routes.achievements, label: content.achievements.title }
      : { href: routes.projects, label: content.projects.title }

  return (
    <article>
      <PageBody>
        <PageHeader
          title={study.title}
          lead={study.summary}
          breadcrumbs={{
            label: ui.breadcrumbs,
            items: [{ href: localePath(locale, parent.href), label: parent.label }],
          }}
        >
          <div className="mt-5 space-y-4">
            {study.status ? <StatusBadge label={study.status} /> : null}
            <MetricList metrics={study.highlights} />
            <TagList items={study.technologies} label={ui.technologies} />
            {repository ? (
              <a
                href={repository}
                rel="noreferrer"
                target="_blank"
                className="inline-flex min-h-11 items-center font-medium underline underline-offset-4"
              >
                {ui.repository}
              </a>
            ) : null}
          </div>
        </PageHeader>

        <Section id="overview" title={ui.sectionLabels.overview}>
          <p className="max-w-3xl text-ink-soft">{study.overview}</p>
          {visualSection === 'overview' ? visual : null}
        </Section>
        {LIST_KEYS.filter((key) => study[key].length > 0).map((key) => (
          <Section key={key} id={key} title={ui.sectionLabels[key]}>
            <BulletList items={study[key]} />
            {key === visualSection ? visual : null}
          </Section>
        ))}

        <ul className="list-disc space-y-1 py-4 pl-5 text-sm text-muted">
          {study.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>

        {kind === 'work' ? (
          <p className="print:hidden">
            <Link
              href={localePath(locale, routes.career)}
              className="inline-flex min-h-11 items-center font-medium text-ink underline underline-offset-4"
            >
              {content.career.title}
            </Link>
          </p>
        ) : null}

        {slug === PORTFOLIO_SLUG ? <AskAiTechDetails locale={locale} /> : null}

        {next && next.slug !== slug ? (
          <p className="border-t border-line-strong pt-6">
            <Link
              href={localePath(locale, caseStudyPath(next))}
              className="inline-flex min-h-11 items-center gap-2 font-medium text-ink underline underline-offset-4"
            >
              <span className="text-muted">{ui.nextCaseStudy}</span>
              {next.title}
              <Icon name="arrow-right" size={16} />
            </Link>
          </p>
        ) : null}
      </PageBody>
      {/* ページを移るたびに足場を監視し直す。 */}
      <PerchCat key={slug} />
    </article>
  )
}
