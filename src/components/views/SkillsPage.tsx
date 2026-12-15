import Link from 'next/link'
import { PerchCat } from '@/components/cat/PerchCat'
import { MatrixTable } from '@/components/charts/MatrixTable'
import { PageBody, PageHeader, Section } from '@/components/ui/primitives'
import { FACTS } from '@/content/facts'
import { AS_OF, PROJECTS, type Project } from '@/content/projects'
import type { LocaleCode, SkillGroup } from '@/content/types'
import { getContent, localePath } from '@/lib/i18n'
import { countMonths, formatMonth, formatMonthCount } from '@/lib/period'
import { routes } from '@/lib/routes'

function GroupList({ groups, moreLabel }: { groups: readonly SkillGroup[]; moreLabel: string }) {
  return (
    <dl className="space-y-5">
      {groups.map((group) => (
        <div key={group.title} className="gap-4 sm:grid sm:grid-cols-[10rem_1fr]">
          <dt className="mb-2 font-semibold text-ink sm:mb-0">{group.title}</dt>
          <dd className="space-y-2">
            {group.items.length > 0 ? (
              <ul aria-label={group.title} className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border border-line-strong bg-surface-raised px-3 py-1 font-medium text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            ) : null}
            {group.more ? (
              <p className="text-sm text-muted">
                {group.items.length > 0 ? (
                  <span className="mr-2 text-subtle">{moreLabel}</span>
                ) : null}
                {group.more.join(' / ')}
              </p>
            ) : null}
          </dd>
        </div>
      ))}
    </dl>
  )
}

/**
 * 本人が使った技術（実務・個人開発・学習中）を先に出し、
 * 案件の技術環境の表は参照用として最後に置く。
 */
export function SkillsPage({ locale }: { locale: LocaleCode }) {
  const content = getContent(locale)
  const { skills, career } = content
  const related = [
    { href: routes.achievements, label: content.achievements.title },
    { href: routes.projects, label: content.projects.title },
    { href: `${routes.career}#certifications`, label: career.certificationsTitle },
  ]

  return (
    <PageBody>
      <PageHeader title={skills.title} lead={skills.lead} />
      {skills.tiers.map((tier) => (
        <Section key={tier.id} id={tier.id} title={tier.title}>
          <p className="mb-4 text-muted">{tier.description}</p>
          <GroupList groups={tier.groups} moreLabel={skills.moreLabel} />
          {tier.id === 'professional' ? (
            <div className="card mt-6 p-4">
              <p className="font-semibold text-ink">{skills.participation.title}</p>
              <p className="mt-1 text-ink-soft">{skills.participation.body}</p>
              <p className="mt-1 text-sm text-muted">{skills.participation.note}</p>
            </div>
          ) : null}
        </Section>
      ))}
      <Section id="environments" title={skills.matrix.title}>
        <EnvironmentMatrix locale={locale} />
      </Section>
      <ul className="flex flex-wrap gap-x-6">
        {related.map((link) => (
          <li key={link.href}>
            <Link
              href={localePath(locale, link.href)}
              className="inline-flex min-h-11 items-center font-medium underline underline-offset-4"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
      <PerchCat />
    </PageBody>
  )
}

/** 案件ごとの技術環境。記載が無いことは、使っていないことを意味しない。 */
function EnvironmentMatrix({ locale }: { locale: LocaleCode }) {
  const { skills, career } = getContent(locale)
  const columns = [...PROJECTS].reverse()
  const groups = skills.tiers.find((tier) => tier.id === 'professional')?.groups ?? []
  const cell = (project: Project, name: string) => {
    if (!project.tech.includes(name)) return false
    // AI 駆動開発は案件の途中からなので、開始月を示す。
    if (name === 'Claude Code') return `${formatMonth(locale, FACTS.aiDrivenStart)}〜`
    return project.versions?.[name]?.cell ?? true
  }

  return (
    <details className="border border-line-strong bg-surface-raised">
      <summary className="flex min-h-11 cursor-pointer items-center px-4 font-medium text-ink">
        {skills.matrix.open}
      </summary>
      <div className="border-t border-line p-4">
        <p className="mb-3 text-sm text-muted">{skills.matrix.caption}</p>
        <MatrixTable
          caption={skills.matrix.title}
          rowHeader={skills.matrix.header}
          columns={columns.map((project) => ({
            key: project.id,
            label: career.entries.find((entry) => entry.id === project.id)?.short ?? project.id,
            note: formatMonthCount(locale, countMonths(project.start, project.end ?? AS_OF)),
          }))}
          groups={groups
            .map((group) => ({
              title: group.title,
              rows: [...group.items, ...(group.more ?? [])]
                .filter((item) => columns.some((project) => project.tech.includes(item)))
                .map((item) => ({
                  label: item,
                  cells: columns.map((project) => cell(project, item)),
                })),
            }))
            .filter((group) => group.rows.length > 0)}
          yesLabel={skills.matrix.yesLabel}
          noLabel={skills.matrix.noLabel}
        />
      </div>
    </details>
  )
}
