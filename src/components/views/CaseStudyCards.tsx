import { MetricList } from '@/components/ui/MetricList'
import { LinkCard, TagList } from '@/components/ui/primitives'
import type { CaseStudyKind, LocaleCode, SiteContent } from '@/content/types'
import { localePath } from '@/lib/i18n'
import { caseStudyPath } from '@/lib/routes'

/** 開発実績と個人開発の一覧で共有するカードの並び。 */
export function CaseStudyCards({
  content,
  locale,
  kind,
  showHighlights = true,
}: {
  content: SiteContent
  locale: LocaleCode
  kind: CaseStudyKind
  /** 同じページに数値の一覧がある場合は、カード内の数値を省く */
  showHighlights?: boolean
}) {
  return (
    <ul className="grid gap-4">
      {content.caseStudies
        .filter((study) => study.kind === kind)
        .map((study) => (
          <li key={study.slug} className="grid">
            <LinkCard
              href={localePath(locale, caseStudyPath(study))}
              title={study.title}
              badge={study.status}
            >
              <p className="max-w-3xl text-muted">{study.summary}</p>
              {showHighlights ? <MetricList metrics={study.highlights} /> : null}
              <TagList items={study.technologies.slice(0, 6)} label={content.ui.technologies} />
            </LinkCard>
          </li>
        ))}
    </ul>
  )
}
