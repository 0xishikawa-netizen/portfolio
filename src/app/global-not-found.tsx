import '@fontsource-variable/inter/wght.css'
import './globals.css'

import type { Metadata } from 'next'
import Link from 'next/link'
import { themeInitScript } from '@/lib/theme'

export const metadata: Metadata = {
  title: '404 — Page not found | Tatsuya Ishikawa',
  robots: { index: false },
}

/** 両言語共通の 404 ページ。存在しない URL からは言語を判断できないため、2言語で表示する。 */
export default function GlobalNotFound() {
  return (
    <html lang="ja" suppressHydrationWarning>
      <body>
        {/* 固定の信頼できる文字列。描画前にテーマと `js` クラスを設定する（ちらつきを防ぐ）。 */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <main className="container-page grid min-h-dvh place-content-center py-32 text-center">
          <p className="font-mono text-sm text-accent">404</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            ページが見つかりません
          </h1>
          <p className="mt-3 text-lg text-muted" lang="en">
            Page not found
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="inline-flex h-12 items-center bg-ink px-6 text-sm font-medium text-canvas"
            >
              トップへ戻る
            </Link>
            <Link
              href="/en"
              lang="en"
              className="inline-flex h-12 items-center border border-line-strong px-6 text-sm font-medium text-ink"
            >
              Back to home
            </Link>
          </div>
        </main>
      </body>
    </html>
  )
}
