import { PerchCat } from '@/components/cat/PerchCat'
import { MetricList } from '@/components/ui/MetricList'
import { PageBody, PageHeader, Section } from '@/components/ui/primitives'
import type { LocaleCode } from '@/content/types'
import { getContent } from '@/lib/i18n'
import { CaseStudyCards } from './CaseStudyCards'

export function AchievementsPage({ locale }: { locale: LocaleCode }) {
  const content = getContent(locale)
  const { achievements } = content
  return (
    <PageBody>
      <PageHeader title={achievements.title} lead={achievements.lead} />
      <Section id="metrics" title={achievements.metricsTitle}>
        <MetricList metrics={achievements.metrics} />
        <p className="mt-5 max-w-3xl text-sm text-muted">{achievements.footnote}</p>
      </Section>
      <CaseStudyCards content={content} locale={locale} kind="work" showHighlights={false} />
      <PerchCat />
    </PageBody>
  )
}
