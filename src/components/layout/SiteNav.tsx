'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Icon } from '@/components/ui/Icon'
import type { LocaleCode, NavItem, UiStrings } from '@/content/types'
import { localePath, parsePath } from '@/lib/i18n'
import { LocaleSwitch } from './LocaleSwitch'
import { MotionToggle } from './MotionToggle'
import { ThemeToggle } from './ThemeToggle'

interface SiteNavProps {
  locale: LocaleCode
  name: string
  nav: NavItem[]
  ui: UiStrings
}

/**
 * サイト内の移動。1024px 以上は左に固定し、それ未満は上部バーと開閉メニューにする。
 * 同じ一覧を1つだけ描画し、見た目は CSS で切り替える（読み上げの重複を避ける）。
 */
export function SiteNav({ locale, name, nav, ui }: SiteNavProps) {
  const pathname = usePathname()
  const current = parsePath(pathname).path
  const [isOpen, setIsOpen] = useState(false)
  const [lastPath, setLastPath] = useState(pathname)
  const toggleRef = useRef<HTMLButtonElement>(null)

  // 移動したらメニューを閉じる（描画中の状態調整で、余分な Effect を避ける）。
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setIsOpen(false)
  }

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setIsOpen(false)
      toggleRef.current?.focus()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  const isCurrent = (href: string) =>
    href === '/' ? current === '/' : current === href || current.startsWith(`${href}/`)

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:w-(--sidebar-width) lg:flex-col lg:border-r lg:border-b-0 print:hidden">
      <div className="flex h-14 items-center justify-between gap-3 px-5 lg:h-20">
        <Link href={localePath(locale, '/')} className="py-2 font-semibold text-ink">
          {name}
        </Link>
        <span className="ml-auto lg:hidden">
          <LocaleSwitch locale={locale} label={ui.switchToLanguage} />
        </span>
        <button
          ref={toggleRef}
          type="button"
          className="inline-flex size-11 items-center justify-center text-ink lg:hidden"
          aria-expanded={isOpen}
          aria-controls="site-menu"
          aria-label={isOpen ? ui.closeMenu : ui.openMenu}
          onClick={() => setIsOpen((open) => !open)}
        >
          <Icon name={isOpen ? 'close' : 'menu'} size={20} />
        </button>
      </div>

      <div
        id="site-menu"
        className={`${isOpen ? 'flex' : 'hidden'} max-h-[calc(100dvh-3.5rem)] flex-col overflow-y-auto lg:flex lg:max-h-none lg:flex-1`}
      >
        <nav aria-label={ui.primaryNav}>
          <ul className="border-t border-line lg:border-t-0">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={localePath(locale, item.href)}
                  aria-current={isCurrent(item.href) ? 'page' : undefined}
                  onClick={() => setIsOpen(false)}
                  className="flex min-h-11 items-center border-l-4 border-transparent px-4 text-ink-soft hover:bg-surface aria-[current=page]:border-accent aria-[current=page]:bg-accent-soft aria-[current=page]:font-semibold aria-[current=page]:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1 px-4 py-3 lg:mt-auto">
          <span className="hidden lg:block">
            <LocaleSwitch locale={locale} label={ui.switchToLanguage} />
          </span>
          <MotionToggle stop={ui.motionStop} play={ui.motionPlay} />
          <ThemeToggle toLight={ui.themeToLight} toDark={ui.themeToDark} />
        </div>
      </div>
    </header>
  )
}
