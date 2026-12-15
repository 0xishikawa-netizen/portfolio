/** 公開用職務経歴書の元データ。PDF が本文と食い違っていないかの判定に使う。 */
import { createHash } from 'node:crypto'
import en from '../../src/content/en'
import ja from '../../src/content/ja'
import { AS_OF, PROJECTS } from '../../src/content/projects'
import type { SiteContent } from '../../src/content/types'

const pick = (c: SiteContent) => ({
  resume: c.resume,
  home: c.home,
  career: c.career,
  skills: c.skills.tiers,
  metrics: c.achievements.metrics,
  personal: c.caseStudies.filter((study) => study.kind === 'personal'),
})

export const resumeHash = (): string =>
  createHash('sha256')
    .update(JSON.stringify({ AS_OF, PROJECTS, ja: pick(ja), en: pick(en) }))
    .digest('hex')
