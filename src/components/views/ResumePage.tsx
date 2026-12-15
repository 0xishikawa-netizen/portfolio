import { AS_OF, PROJECTS, projectTechNames } from '@/content/projects'
import type { LocaleCode, SkillTier } from '@/content/types'
import { getContent } from '@/lib/i18n'
import { formatMonth, formatPeriod } from '@/lib/period'
import { formatTeam } from '@/lib/team'

const skillLines = (tier: SkillTier) =>
  tier.groups.map((group) => ({
    title: group.title,
    items: [...group.items, ...(group.more ?? [])].join(' / '),
  }))

function Heading({ children }: { children: string }) {
  return (
    <h2 className="mt-7 break-after-avoid border-b-2 border-line-strong pb-1 text-lg font-semibold text-ink print:mt-4 print:text-[11.5pt]">
      {children}
    </h2>
  )
}

/**
 * 公開用の職務経歴書。サイトと同じ公開データだけから組み立てる。
 * 連絡先、所属企業名、顧客名は持たない。PDF は `npm run resume:pdf` でこのページから作る。
 */
export function ResumePage({ locale }: { locale: LocaleCode }) {
  const content = getContent(locale)
  const { home, career, skills, achievements, resume, caseStudies } = content
  const projects = PROJECTS.flatMap((project) => {
    const entry = career.entries.find((item) => item.id === project.id)
    return entry ? [{ ...project, entry }] : []
  })
  const tier = (id: SkillTier['id']) => skills.tiers.find((item) => item.id === id)
  const professional = tier('professional')
  const learning = tier('learning')

  return (
    <article
      data-resume
      className="mx-auto max-w-[50rem] px-5 py-10 text-ink-soft print:max-w-none print:p-0 print:text-[9pt] print:leading-[1.5]"
    >
      <header>
        <h1 className="text-2xl font-semibold text-ink print:text-[18pt]">{resume.title}</h1>
        <p className="mt-2 text-lg text-ink print:text-[12pt]">
          {home.name}（{home.nameAlt}）
        </p>
        <p>{home.role}</p>
        <p className="text-muted">
          {career.charts.asOfLabel} {formatMonth(locale, AS_OF)}
        </p>
      </header>

      <Heading>{resume.summaryTitle}</Heading>
      <p className="mt-2">
        {home.lead} {home.intro}
      </p>
      <ul className="mt-2">
        {home.facts.map((fact) => (
          <li key={fact.label}>
            {fact.label}: {fact.value}
          </li>
        ))}
      </ul>

      {professional ? (
        <>
          <Heading>{resume.skillsTitle}</Heading>
          <dl className="mt-2">
            {skillLines(professional).map((line) => (
              <div key={line.title} className="break-inside-avoid gap-4 py-0.5 sm:flex print:flex">
                <dt className="w-40 shrink-0 font-semibold text-ink">{line.title}</dt>
                <dd>{line.items}</dd>
              </div>
            ))}
          </dl>
        </>
      ) : null}

      <Heading>{achievements.metricsTitle}</Heading>
      <ul className="mt-2">
        {achievements.metrics.map((metric) => (
          <li key={metric.label}>
            {metric.label}: {metric.value}
            {metric.unit ? ` ${metric.unit}` : ''}
            {locale === 'ja' ? `（${metric.detail}）` : ` (${metric.detail})`}
          </li>
        ))}
      </ul>

      <Heading>{resume.careerTitle}</Heading>
      {projects.map(({ entry, ...project }) => (
        <section key={project.id} className="mt-4 break-inside-avoid">
          <h3 className="font-semibold text-ink">{entry.title}</h3>
          <p className="text-muted">
            {formatPeriod(locale, project.start, project.end)} / {formatTeam(locale, project)} /{' '}
            {career.charts.frontendLabel} {project.frontendShare * 10}% :{' '}
            {career.charts.backendLabel} {100 - project.frontendShare * 10}%
            {career.charts.ratioApprox}
          </p>
          <p className="mt-1">{entry.overview}</p>
          <ul className="mt-1 list-disc pl-5">
            {entry.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <p className="mt-1 text-muted">
            {career.charts.environmentLabel}: {projectTechNames(project).join(' / ')}
          </p>
        </section>
      ))}

      <Heading>{career.certificationsTitle}</Heading>
      <ul className="mt-2">
        {career.certifications.map((item) => (
          <li key={item.name}>
            {item.date}　{item.name}（{item.issuer}）
          </li>
        ))}
      </ul>

      <Heading>{resume.personalTitle}</Heading>
      {caseStudies
        .filter((study) => study.kind === 'personal')
        .map((study) => (
          <section key={study.slug} className="mt-3 break-inside-avoid">
            <h3 className="font-semibold text-ink">
              {study.title}
              {study.status ? `（${study.status}）` : ''}
            </h3>
            <p className="mt-1">{study.summary}</p>
            <p className="text-muted">{study.technologies.join(' / ')}</p>
          </section>
        ))}

      {learning ? (
        <>
          <Heading>{learning.title}</Heading>
          <p className="mt-2">{skillLines(learning).map((line) => line.items)}</p>
        </>
      ) : null}
    </article>
  )
}
