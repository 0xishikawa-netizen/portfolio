import type { Metadata } from 'next'
import { ResumePage } from '@/components/views/ResumePage'
import { getContent } from '@/lib/i18n'
import { buildMetadata } from '@/lib/metadata'

// PDF の元になる印刷用ページ。検索結果には出さない。
export const metadata: Metadata = {
  ...buildMetadata({ locale: 'en', path: '/resume', title: getContent('en').resume.title }),
  robots: { index: false, follow: false },
}

export default function Page() {
  return <ResumePage locale="en" />
}
