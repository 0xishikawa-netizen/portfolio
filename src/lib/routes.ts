import type { CaseStudy, CaseStudyKind } from '@/content/types'

/** 言語に依存しないパス。言語ごとの接頭辞は `localePath` で付ける。 */
export const routes = {
  home: '/',
  career: '/career',
  achievements: '/achievements',
  skills: '/skills',
  projects: '/projects',
  profile: '/profile',
  assistant: '/assistant',
} as const

const sectionOf: Record<CaseStudyKind, string> = {
  work: routes.achievements,
  personal: routes.projects,
}

export const caseStudyPath = ({ kind, slug }: Pick<CaseStudy, 'kind' | 'slug'>): string =>
  `${sectionOf[kind]}/${slug}`
