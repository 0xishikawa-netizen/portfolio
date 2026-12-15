import type { Metadata } from 'next'
import type { LocaleCode } from '@/content/types'
import { getContent, localeMeta, localePath } from './i18n'
import { caseStudyPath, routes } from './routes'
import { siteUrl } from './site'

interface BuildMetadataOptions {
  locale: LocaleCode
  /** 言語に依存しないパス（例: "/"、"/achievements/sql-performance"） */
  path: string
  title?: string
  description?: string
  type?: 'website' | 'article'
}

/** タイトル、説明、canonical、hreflang の別言語指定、Open Graph、Twitter カード。 */
export function buildMetadata({
  locale,
  path,
  title,
  description,
  type = 'website',
}: BuildMetadataOptions): Metadata {
  const content = getContent(locale)
  const resolvedTitle = title ?? content.meta.title
  const resolvedDescription = description ?? content.meta.description
  const url = localePath(locale, path)
  const other: LocaleCode = locale === 'ja' ? 'en' : 'ja'

  return {
    metadataBase: new URL(siteUrl),
    title: resolvedTitle,
    description: resolvedDescription,
    alternates: {
      canonical: url,
      languages: {
        ja: localePath('ja', path),
        en: localePath('en', path),
        'x-default': localePath('ja', path),
      },
    },
    openGraph: {
      type,
      url,
      title: resolvedTitle,
      description: resolvedDescription,
      siteName: content.home.name,
      locale: localeMeta[locale].ogLocale,
      alternateLocale: [localeMeta[other].ogLocale],
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: content.meta.ogImageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: resolvedTitle,
      description: resolvedDescription,
      images: ['/og-image.png'],
    },
    icons: {
      icon: [
        { url: '/favicon.svg', type: 'image/svg+xml' },
        { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      ],
      apple: '/apple-touch-icon.png',
    },
    formatDetection: { telephone: false, email: false, address: false },
  }
}

type ContentPage = 'career' | 'achievements' | 'skills' | 'projects' | 'profile' | 'assistant'

/** 一覧系ページ共通の metadata。 */
export function pageMetadata(locale: LocaleCode, page: ContentPage): Metadata {
  const content = getContent(locale)
  return buildMetadata({
    locale,
    path: routes[page],
    title: `${content[page].title} | ${content.home.name}`,
    description: content[page].lead,
  })
}

export function caseStudyMetadata(locale: LocaleCode, slug: string): Metadata {
  const content = getContent(locale)
  const study = content.caseStudies.find((c) => c.slug === slug)
  if (!study) return {}
  return buildMetadata({
    locale,
    path: caseStudyPath(study),
    title: `${study.title} | ${content.home.name}`,
    description: study.summary,
    type: 'article',
  })
}
