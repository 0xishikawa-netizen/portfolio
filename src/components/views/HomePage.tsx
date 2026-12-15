import { HeroCat } from '@/components/cat/HeroCat'
import Link from 'next/link'
import { LinkCard, PageBody } from '@/components/ui/primitives'
import { siteOwner } from '@/content/site'
import type { LocaleCode } from '@/content/types'
import { getContent, localePath } from '@/lib/i18n'
import { siteUrl } from '@/lib/site'

/** 目次の役割を持つトップページ。詳しい内容は各ページに置き、ここには要約だけを出す。 */
/** 1ページ構成だった頃の節アンカー。共有済みのリンクが該当するカードに着くようにする。 */
const LEGACY_ANCHORS: Record<string, string> = {
  '/profile': 'about',
  '/achievements': 'work',
  '/skills': 'skills',
  '/career': 'career',
}

export function HomePage({ locale }: { locale: LocaleCode }) {
  const { home, ui } = getContent(locale)
  const altLang = locale === 'ja' ? 'en' : 'ja'
  const path = localePath(locale, '/')
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteOwner.nameEn,
    alternateName: siteOwner.nameJa,
    jobTitle: home.role,
    url: `${siteUrl}${path === '/' ? '' : path}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: siteOwner.locality,
      addressCountry: siteOwner.country,
    },
  }
  return (
    <PageBody>
      <script
        type="application/ld+json"
        // 固定値だけから組み立てる。`<` をエスケープしてタグを抜けられないようにする。
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <header>
        <h1 className="text-[1.75rem] font-semibold text-ink sm:text-3xl">
          {home.name}
          <span lang={altLang} className="ml-3 text-base font-normal text-muted">
            {home.nameAlt}
          </span>
        </h1>
        <p className="mt-1 text-sm text-muted">{home.role}</p>
        <p className="mt-4 text-lg font-medium text-ink">{home.lead}</p>
        <p className="mt-2 max-w-2xl text-ink-soft">{home.intro}</p>
        {/* 黒猫の通り道。専用の行なので、文字や操作部品に重ならない。 */}
        <div className="relative mt-2 border-b border-line-strong">
          <p className="pointer-events-none absolute top-full right-0 mt-1 hidden text-sm text-subtle md:block">
            {home.catHint}
          </p>
          <HeroCat label={ui.catHero} />
        </div>
        <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-2 text-sm">
          {home.facts.map((fact) => (
            <div key={fact.label} className="flex gap-3">
              <dt className="text-subtle">{fact.label}</dt>
              <dd className="text-ink">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <section id="impact" className="mt-10" aria-labelledby="strengths-title">
        <h2 id="strengths-title" className="text-xl font-semibold text-ink">
          {home.strengthsTitle}
        </h2>
        <ul className="mt-4 grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {home.strengths.map((strength) => (
            <li
              key={strength.href}
              className="border-t border-line-strong pt-3 sm:[&:last-child:nth-child(odd)]:col-span-2"
            >
              <h3 className="font-semibold text-ink">
                <Link
                  href={localePath(locale, strength.href)}
                  className="inline-flex min-h-11 items-center underline underline-offset-4"
                >
                  {strength.title}
                </Link>
              </h3>
              <p className="text-ink-soft">{strength.body}</p>
              <p className="mt-1 text-sm text-muted">{strength.tech}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {home.cards.map((card) => (
            <li key={card.href} id={LEGACY_ANCHORS[card.href]} className="grid">
              <LinkCard href={localePath(locale, card.href)} title={card.title} headingLevel="h2">
                <p className="text-muted">{card.body}</p>
              </LinkCard>
            </li>
          ))}
        </ul>
      </section>
    </PageBody>
  )
}
