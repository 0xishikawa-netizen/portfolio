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
}: PageProps<'/projects/[slug]'>): Promise<Metadata> {
  return caseStudyMetadata('ja', (await params).slug)
}

export default async function Page({ params }: PageProps<'/projects/[slug]'>) {
  return <CaseStudyPage locale="ja" kind="personal" slug={(await params).slug} />
}
