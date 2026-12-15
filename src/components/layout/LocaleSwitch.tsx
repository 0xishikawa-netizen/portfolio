'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { LocaleCode } from '@/content/types'
import { localePath, parsePath } from '@/lib/i18n'

export function LocaleSwitch({ locale, label }: { locale: LocaleCode; label: string }) {
  const pathname = usePathname()
  const target: LocaleCode = locale === 'ja' ? 'en' : 'ja'
  const href = localePath(target, parsePath(pathname).path)

  return (
    <Link
      href={href}
      hrefLang={target}
      lang={target}
      className="inline-flex h-11 items-center gap-1.5 px-2 font-mono text-sm text-muted uppercase transition-colors duration-200 hover:text-ink"
    >
      <span>{label}</span>
    </Link>
  )
}
