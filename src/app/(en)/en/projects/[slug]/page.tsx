import type { Metadata } from 'next'
import { CaseStudyPage } from '@/components/views/CaseStudyPage'
import { caseStudySlugs } from '@/lib/i18n'
import { caseStudyMetadata } from '@/lib/metadata'

export const dynamicParams = false

export function generateStaticParams() {
  return caseStudySlugs('personal').map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: PageProps<'/en/projects/[slug]'>): Promise<Metadata> {
  return caseStudyMetadata('en', (await params).slug)
}

export default async function Page({ params }: PageProps<'/en/projects/[slug]'>) {
  return <CaseStudyPage locale="en" kind="personal" slug={(await params).slug} />
}
