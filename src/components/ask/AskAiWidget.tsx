'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useId, useRef, useState } from 'react'
import { ASK_OPEN_EVENT, ASK_STATE_EVENT, type AskStateDetail } from '@/lib/ask'
import { ChatView, type AskAiProps } from './ChatView'
import { useAskChat } from './useAskChat'

/** パネルが全画面になる幅（Tailwind の sm 未満）。 */
const FULL_SCREEN_QUERY = '(max-width: 639px)'

export function AskAiWidget({ locale, copy }: AskAiProps) {
  const [isOpen, setIsOpen] = useState(false)
  // 中身は初めて開くまで描画しない。全ページの HTML に同じ見出しと説明が入るのを避ける。
  const [hasOpened, setHasOpened] = useState(false)
  const previousFocus = useRef<HTMLElement | null>(null)
  const titleId = useId()
  const chat = useAskChat(locale)
  const pathname = usePathname()
  const [lastPath, setLastPath] = useState(pathname)

  if (pathname !== lastPath) {
    setLastPath(pathname)
    if (window.matchMedia(FULL_SCREEN_QUERY).matches) setIsOpen(false)
  }

  function handleClose() {
    setIsOpen(false)
  }

  // 全画面で開いている間は、隠れているページへキーボードや読み上げが移らないようにする。
  useEffect(() => {
    if (!isOpen) return
    const media = window.matchMedia(FULL_SCREEN_QUERY)
    const page = document.getElementById('top')
    const apply = () => {
      if (page) page.inert = media.matches
    }
    apply()
    media.addEventListener('change', apply)
    return () => {
      media.removeEventListener('change', apply)
      if (page) page.inert = false
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) {
      previousFocus.current?.focus()
      previousFocus.current = null

      function handleOpen() {
        const active = document.activeElement
        previousFocus.current = active instanceof HTMLElement ? active : null
        setHasOpened(true)
        setIsOpen(true)
      }

      window.addEventListener(ASK_OPEN_EVENT, handleOpen)
      return () => window.removeEventListener(ASK_OPEN_EVENT, handleOpen)
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && !event.isComposing) handleClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent<AskStateDetail>(ASK_STATE_EVENT, {
        detail: { open: isOpen, busy: chat.isBusy },
      }),
    )
  }, [isOpen, chat.isBusy])

  return (
    <section
      id="ask-ai-panel"
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      hidden={!isOpen}
      className="fixed inset-0 z-[60] flex flex-col bg-canvas sm:inset-auto sm:right-6 sm:bottom-6 sm:h-[min(640px,calc(100dvh-6rem))] sm:w-[400px] sm:border sm:border-line-strong sm:bg-surface-raised sm:shadow-[var(--shadow-pop)]"
    >
      {hasOpened ? (
        <ChatView
          locale={locale}
          copy={copy}
          chat={chat}
          titleId={titleId}
          panel={{ isOpen, onClose: handleClose }}
        />
      ) : null}
    </section>
  )
}
