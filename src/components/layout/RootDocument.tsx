import '@fontsource-variable/inter/wght.css'
import '@fontsource/jetbrains-mono/latin-400.css'
import '@fontsource/jetbrains-mono/latin-500.css'
import '@/app/globals.css'

import type { ReactNode } from 'react'
import { AskAiWidget } from '@/components/ask/AskAiWidget'
import type { LocaleCode } from '@/content/types'
import { getAskContent } from '@/lib/ask'
import { getContent, localeMeta } from '@/lib/i18n'
import { themeInitScript } from '@/lib/theme'
import { SiteFooter } from './SiteFooter'
import { SiteNav } from './SiteNav'

/** 両言語のルートレイアウトで共有する <html>。言語ごとに正しい `lang` を静的に出力する。 */
export function RootDocument({ locale, children }: { locale: LocaleCode; children: ReactNode }) {
  const content = getContent(locale)
  return (
    <html lang={localeMeta[locale].htmlLang} suppressHydrationWarning>
      <body>
        {/* JavaScript がないと開閉ボタンが働かないため、メニューを常に表示する。 */}
        <noscript>
          <style>{'#site-menu{display:flex}'}</style>
        </noscript>
        {/* 固定の文字列。描画前にテーマを適用して、ちらつきを防ぐ。 */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <div id="top" className="flex min-h-dvh flex-col">
          <a
            href="#main"
            className="sr-only z-[60] bg-ink px-4 py-2 text-canvas focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
          >
            {content.ui.skipToContent}
          </a>
          <SiteNav locale={locale} name={content.home.name} nav={content.nav} ui={content.ui} />
          <div className="flex flex-1 flex-col lg:pl-(--sidebar-width) print:pl-0">
            <main id="main" tabIndex={-1} className="flex-1 outline-none">
              {children}
            </main>
            <SiteFooter content={content} />
          </div>
        </div>
        <AskAiWidget locale={locale} copy={getAskContent(locale).widget} />
      </body>
    </html>
  )
}
