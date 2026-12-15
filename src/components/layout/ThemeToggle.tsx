'use client'

import { useSyncExternalStore } from 'react'
import { Icon } from '@/components/ui/Icon'
import { THEME_STORAGE_KEY } from '@/lib/theme'

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  return () => observer.disconnect()
}

const getIsDark = () => document.documentElement.classList.contains('dark')

export function ThemeToggle({ toLight, toDark }: { toLight: string; toDark: string }) {
  // サーバーでは null → ハイドレーションの不一致を避けるため、中立の仮表示にする。
  const isDark = useSyncExternalStore<boolean | null>(subscribe, getIsDark, () => null)
  const label = isDark ? toLight : toDark

  function toggle() {
    const root = document.documentElement
    const next = !root.classList.contains('dark')
    root.classList.add('no-transitions')
    root.classList.toggle('dark', next)
    root.classList.toggle('light', !next)
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next ? 'dark' : 'light')
    } catch {
      // 保存領域が使えない場合がある（プライベートモードなど）。その場合も、このページの表示中は切り替えが働く。
    }
    requestAnimationFrame(() =>
      requestAnimationFrame(() => root.classList.remove('no-transitions')),
    )
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="inline-flex size-11 items-center justify-center text-muted transition-colors duration-200 hover:text-ink"
    >
      {isDark === null ? (
        <span className="block size-4" aria-hidden="true" />
      ) : (
        <Icon name={isDark ? 'sun' : 'moon'} size={16} />
      )}
    </button>
  )
}
