import Link from 'next/link'
import { PerchCat } from '@/components/cat/PerchCat'
import { PageBody, PageHeader, Section } from '@/components/ui/primitives'
import type { LocaleCode } from '@/content/types'
import { getContent, localePath } from '@/lib/i18n'
import { routes } from '@/lib/routes'

/** 開発の考え方が中心。経歴の詳しい内容は職務経歴に置き、ここでは繰り返さない。 */
export function ProfilePage({ locale }: { locale: LocaleCode }) {
  const { profile, career } = getContent(locale)
  return (
    <PageBody>
      <PageHeader title={profile.title} lead={profile.lead} />
      <Section id="principles" title={profile.principlesTitle}>
        <dl className="grid gap-4 sm:grid-cols-2">
          {profile.principles.map((principle) => (
            <div key={principle.title} className="card p-4">
              <dt className="font-semibold text-ink">{principle.title}</dt>
              <dd className="mt-1 text-muted">{principle.body}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="background" title={profile.backgroundTitle}>
        <p className="max-w-3xl text-ink-soft">{profile.background}</p>
        <Link
          href={localePath(locale, routes.career)}
          className="inline-flex min-h-11 items-center font-medium underline underline-offset-4"
        >
          {career.title}
        </Link>
      </Section>

      <Section id="next" title={profile.nextTitle}>
        <p className="max-w-3xl text-ink-soft">{profile.next}</p>
      </Section>
      <PerchCat />
    </PageBody>
  )
}
