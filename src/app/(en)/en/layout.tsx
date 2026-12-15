import type { ReactNode } from 'react'
import { RootDocument } from '@/components/layout/RootDocument'

export { viewport } from '@/lib/viewport'

/** 英語版のルートレイアウト（"/en" で配信）。 */
export default function EnRootLayout({ children }: { children: ReactNode }) {
  return <RootDocument locale="en">{children}</RootDocument>
}
