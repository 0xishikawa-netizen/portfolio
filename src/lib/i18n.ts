import en from '@/content/en'
import ja from '@/content/ja'
import type { CaseStudyKind, LocaleCode, SiteContent } from '@/content/types'

/**
 * ルーティング: 日本語が既定の言語で "/"、英語は "/en" 配下。
 * 文章はすべて src/content/{ja,en}.ts に置き、コンポーネントに表示文を直接書かない。
 */
export const locales = ['ja', 'en'] as const satisfies readonly LocaleCode[]
export const defaultLocale: LocaleCode = 'ja'

export const localeMeta: Record<LocaleCode, { htmlLang: string; ogLocale: string; label: string }> =
  {
    ja: { htmlLang: 'ja', ogLocale: 'ja_JP', label: '日本語' },
    en: { htmlLang: 'en', ogLocale: 'en_US', label: 'English' },
  }

const dictionaries: Record<LocaleCode, SiteContent> = { ja, en }

export function getContent(locale: LocaleCode): SiteContent {
  return dictionaries[locale]
}

/** 内部パスに言語の接頭辞を付ける。`localePath('en', '/career')` → `/en/career`。 */
export function localePath(locale: LocaleCode, path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`
  if (locale === defaultLocale) return clean
  return clean === '/' ? `/${locale}` : `/${locale}${clean}`
}

/** パス名を、言語と、言語に依存しない残りの部分に分ける。 */
export function parsePath(pathname: string): { locale: LocaleCode; path: string } {
  const match = pathname.match(/^\/en(\/.*)?$/)
  if (match) return { locale: 'en', path: match[1] || '/' }
  return { locale: 'ja', path: pathname || '/' }
}

export function caseStudySlugs(kind: CaseStudyKind): string[] {
  return ja.caseStudies.filter((c) => c.kind === kind).map((c) => c.slug)
}
