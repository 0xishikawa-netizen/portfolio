import type { ReactNode } from 'react'
import { RootDocument } from '@/components/layout/RootDocument'

export { viewport } from '@/lib/viewport'

/** 日本語版（既定の言語。"/" で配信）のルートレイアウト。 */
export default function JaRootLayout({ children }: { children: ReactNode }) {
  return <RootDocument locale="ja">{children}</RootDocument>
}
