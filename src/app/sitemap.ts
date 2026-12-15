import type { MetadataRoute } from 'next'
import { getContent, localePath } from '@/lib/i18n'
import { caseStudyPath, routes } from '@/lib/routes'
import { siteUrl } from '@/lib/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...Object.values(routes), ...getContent('ja').caseStudies.map(caseStudyPath)]
  const lastModified = new Date()
  return paths.flatMap((path) => {
    const languages = {
      ja: `${siteUrl}${localePath('ja', path)}`,
      en: `${siteUrl}${localePath('en', path)}`,
    }
    return [
      { url: languages.ja, lastModified, alternates: { languages } },
      { url: languages.en, lastModified, alternates: { languages } },
    ]
  })
}
