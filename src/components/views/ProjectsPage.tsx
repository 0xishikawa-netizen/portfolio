import { PageBody, PageHeader } from '@/components/ui/primitives'
import type { LocaleCode } from '@/content/types'
import { getContent } from '@/lib/i18n'
import { CaseStudyCards } from './CaseStudyCards'

export function ProjectsPage({ locale }: { locale: LocaleCode }) {
  const content = getContent(locale)
  return (
    <PageBody>
      <PageHeader title={content.projects.title} lead={content.projects.lead} />
      <CaseStudyCards content={content} locale={locale} kind="personal" />
    </PageBody>
  )
}
