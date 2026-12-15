import type { Metadata } from 'next'
import { CaseStudyPage } from '@/components/views/CaseStudyPage'
import { caseStudySlugs } from '@/lib/i18n'
import { caseStudyMetadata } from '@/lib/metadata'

export const dynamicParams = false

export function generateStaticParams() {
  return caseStudySlugs('work').map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: PageProps<'/achievements/[slug]'>): Promise<Metadata> {
  return caseStudyMetadata('ja', (await params).slug)
}

export default async function Page({ params }: PageProps<'/achievements/[slug]'>) {
  return <CaseStudyPage locale="ja" kind="work" slug={(await params).slug} />
}
