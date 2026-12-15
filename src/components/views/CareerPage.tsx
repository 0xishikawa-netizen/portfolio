import Link from 'next/link'
import { PerchCat } from '@/components/cat/PerchCat'
import { GanttChart } from '@/components/charts/GanttChart'
import { MatrixTable } from '@/components/charts/MatrixTable'
import { RatioBars } from '@/components/charts/RatioBars'
import { BulletList, PageBody, PageHeader, Section, TagList } from '@/components/ui/primitives'
import { PrintButton } from '@/components/ui/PrintButton'
import { VisualFrame } from '@/components/visuals/VisualFrame'
import { AS_OF, PHASES, PROJECTS, projectTechNames } from '@/content/projects'
import { resumeFiles } from '@/content/site'
import type { LocaleCode } from '@/content/types'
import { getContent, localePath } from '@/lib/i18n'
import { formatMonth, formatPeriod } from '@/lib/period'
import { caseStudyPath } from '@/lib/routes'
import { formatTeam } from '@/lib/team'
import { buildPeriodChart } from './careerCharts'

export function CareerPage({ locale }: { locale: LocaleCode }) {
  const content = getContent(locale)
  const { career, ui } = content
  const { charts } = career
  const period = buildPeriodChart(locale, career)
  // 経歴の説明と案件データを id で結ぶ。新しい順。
  const projects = PROJECTS.flatMap((project) => {
    const entry = career.entries.find((item) => item.id === project.id)
    return entry ? [{ ...project, entry }] : []
  })
  const oldestFirst = [...projects].reverse()

  return (
    <PageBody>
      {/* 印刷・PDF では画面の枠が出ないため、誰のいつ時点の経歴かをここで示す。 */}
      <p className="hidden text-sm text-muted print:block">
        {content.home.name}（{content.home.role}）／ {charts.asOfLabel} {formatMonth(locale, AS_OF)}
      </p>
      <PageHeader title={career.title} lead={career.lead}>
        <div className="flex flex-wrap items-start gap-x-3">
          <a
            href={resumeFiles[locale]}
            download
            className="mt-5 inline-flex min-h-11 items-center bg-ink px-4 text-sm font-medium text-canvas hover:opacity-90 print:hidden"
          >
            {content.resume.download}
          </a>
          <PrintButton label={ui.print} />
        </div>
      </PageHeader>

      <div className="space-y-6">
        <VisualFrame
          title={charts.periodTitle}
          caption={`${charts.gapNote}（${charts.asOfLabel} ${formatMonth(locale, AS_OF)}）`}
        >
          <GanttChart {...period} />
        </VisualFrame>

        <VisualFrame title={charts.ratioTitle} caption={charts.ratioCaption}>
          <RatioBars
            firstLabel={charts.frontendLabel}
            secondLabel={charts.backendLabel}
            rows={oldestFirst.map((p) => ({
              key: p.id,
              label: p.entry.short,
              firstShare: p.frontendShare / 10,
              value: `${p.frontendShare * 10}% / ${100 - p.frontendShare * 10}%`,
            }))}
          />
        </VisualFrame>

        <VisualFrame title={charts.phaseTitle} caption={charts.phaseCaption}>
          <MatrixTable
            caption={charts.phaseTitle}
            rowHeader={charts.phaseHeader}
            columns={oldestFirst.map((p) => ({ key: p.id, label: p.entry.short }))}
            groups={[
              {
                rows: PHASES.map((phase) => ({
                  label: charts.phases[phase],
                  cells: oldestFirst.map((p) => p.entry.phases[phase] ?? false),
                })),
              },
            ]}
            yesLabel={charts.yesLabel}
            noLabel={charts.noLabel}
          />
        </VisualFrame>
      </div>

      <Section id="details" title={charts.detailsTitle}>
        <ul className="space-y-4">
          {projects.map(({ entry, ...project }) => (
            <li key={project.id} className="card break-inside-avoid p-5">
              <p className="text-sm text-muted tabular-nums">
                {formatPeriod(locale, project.start, project.end)}
                <span className="mx-2" aria-hidden="true">
                  /
                </span>
                {formatTeam(locale, project)}
              </p>
              <h3 className="mt-1 text-lg font-semibold text-ink">{entry.title}</h3>
              <dl className="mt-3 space-y-3">
                <div>
                  <dt className="text-sm font-semibold text-subtle">{charts.overviewLabel}</dt>
                  <dd className="text-ink-soft">{entry.overview}</dd>
                </div>
                <div>
                  <dt className="mb-1 text-sm font-semibold text-subtle">{charts.roleLabel}</dt>
                  <dd>
                    <BulletList items={entry.points} />
                  </dd>
                </div>
              </dl>
              {entry.caseStudySlugs ? (
                <ul className="mt-3 print:hidden">
                  {content.caseStudies
                    .filter((study) => entry.caseStudySlugs?.includes(study.slug))
                    .map((study) => (
                      <li key={study.slug}>
                        <Link
                          href={localePath(locale, caseStudyPath(study))}
                          className="inline-flex min-h-11 items-center font-medium underline underline-offset-4"
                        >
                          {study.title}
                        </Link>
                      </li>
                    ))}
                </ul>
              ) : null}
              <div className="mt-4">
                <p className="text-ink-muted mb-2 text-sm">{charts.environmentLabel}</p>
                <TagList items={projectTechNames(project)} label={charts.environmentLabel} />
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="certifications" title={career.certificationsTitle}>
        <ul>
          {career.certifications.map((certification) => (
            <li
              key={certification.name}
              className="flex flex-col gap-1 border-b border-line py-3 sm:flex-row sm:gap-6"
            >
              <span className="w-24 shrink-0 text-muted tabular-nums">{certification.date}</span>
              <span className="font-medium text-ink">{certification.name}</span>
              <span className="text-muted sm:ml-auto">{certification.issuer}</span>
            </li>
          ))}
        </ul>
      </Section>
      <PerchCat />
    </PageBody>
  )
}
