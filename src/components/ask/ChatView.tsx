import Link from 'next/link'
import { useEffect, useId, useRef, type FormEvent, type KeyboardEvent } from 'react'
import { askLimits, type AskSource } from '@/ask/config'
import { AskCat } from '@/components/cat/AskCat'
import { Icon } from '@/components/ui/Icon'
import type { AskWidgetCopy } from '@/content/ask/types'
import type { LocaleCode } from '@/content/types'
import { localePath } from '@/lib/i18n'
import { caseStudyPath } from '@/lib/routes'
import type { ChatMessage } from './askProtocol'
import { citedNumbers, Markdown } from './Markdown'
import type { useAskChat } from './useAskChat'

export interface AskAiProps {
  locale: LocaleCode
  copy: AskWidgetCopy
}

interface ChatViewProps extends AskAiProps {
  chat: ReturnType<typeof useAskChat>
  /** パネルの見出しに付ける id。ページ版は見出しを出さないので持たない。 */
  titleId?: string
  panel?: { isOpen: boolean; onClose: () => void }
}

export function ChatView({ locale, copy, chat, titleId, panel }: ChatViewProps) {
  const { messages, input, isBusy, setInput, ask, stop, reset } = chat
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const logRef = useRef<HTMLDivElement>(null)
  const inputId = useId()
  const counterId = useId()
  const privacyId = useId()
  const isPanelOpen = panel?.isOpen
  const isTooLong = input.length > askLimits.messageChars

  useEffect(() => {
    if (isPanelOpen) inputRef.current?.focus()
  }, [isPanelOpen])

  // ページ版では読んでいる位置を動かさず、パネル内だけ末尾を追う。
  useEffect(() => {
    const log = logRef.current
    if (isPanelOpen && log) log.scrollTop = log.scrollHeight
  }, [messages, isPanelOpen])

  function handleSend(question: string) {
    void ask(question)
    inputRef.current?.focus()
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    handleSend(input)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    // Safari では変換確定時に isComposing が先に false に戻る場合がある。
    if (event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229) return
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      handleSend(input)
    }
  }

  function handleReset() {
    reset()
    inputRef.current?.focus()
  }

  const toHref = (href: string) => {
    const [path = '/', hash] = href.split('#')
    return `${localePath(locale, path)}${hash ? `#${hash}` : ''}`
  }

  return (
    <>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-[44px] right-10 w-[66px] ${panel ? 'hidden sm:block' : ''}`}
      >
        <AskCat busy={isBusy} open={isPanelOpen ?? true} />
      </div>
      {/* 低い画面でも入力欄とログを操作できるよう、必要に応じてパネル全体もスクロールさせる。 */}
      <div className={panel ? 'flex min-h-0 flex-1 flex-col overflow-y-auto' : undefined}>
        {/* ページ版は直前にページの見出しと説明があるので、ここでは繰り返さない。 */}
        <header
          className={`flex items-start gap-3 px-5 ${
            panel ? 'justify-between border-b border-line py-4' : 'justify-end'
          }`}
        >
          {panel ? (
            <div className="min-w-0">
              <h2
                id={titleId}
                className="flex items-center gap-2 font-semibold tracking-tight text-ink"
              >
                <Icon name="sparkles" size={16} className="text-accent" />
                {copy.title}
              </h2>
              <p className="mt-0.5 text-sm text-muted">{copy.subtitle}</p>
            </div>
          ) : null}
          {/* ページ版では、消す会話があるときだけ操作を出す。 */}
          <div
            className={`flex shrink-0 items-center gap-1 ${panel || messages.length > 0 ? '' : 'hidden'}`}
          >
            <button
              type="button"
              onClick={handleReset}
              disabled={messages.length === 0}
              aria-label={copy.reset}
              title={copy.reset}
              className="inline-flex size-11 items-center justify-center text-muted hover:bg-surface hover:text-ink disabled:opacity-40"
            >
              <Icon name="refresh" size={16} />
            </button>
            {panel ? (
              <button
                type="button"
                onClick={panel.onClose}
                aria-label={copy.close}
                title={copy.close}
                className="inline-flex size-11 items-center justify-center text-muted hover:bg-surface hover:text-ink"
              >
                <Icon name="close" size={16} />
              </button>
            ) : null}
          </div>
        </header>

        <div
          ref={logRef}
          role="log"
          tabIndex={panel ? 0 : undefined}
          aria-live="polite"
          aria-busy={isBusy}
          aria-relevant="additions text"
          className={`space-y-5 px-5 py-5 wrap-anywhere ${panel ? 'min-h-32 flex-1 overflow-y-auto' : ''}`}
        >
          {messages.length === 0 ? (
            <div className="space-y-5">
              {panel ? <p className="text-base text-ink-soft">{copy.intro}</p> : null}
              <div>
                <p className="text-sm font-semibold text-subtle">{copy.suggestionsTitle}</p>
                <ul className={`mt-3 grid gap-2 ${panel ? '' : 'sm:grid-cols-2'}`}>
                  {copy.suggestions.map((suggestion) => (
                    <li key={suggestion}>
                      <button
                        type="button"
                        onClick={() => handleSend(suggestion)}
                        className="min-h-11 w-full border border-line-strong px-4 py-2.5 text-left text-sm text-ink hover:border-accent hover:bg-accent-soft"
                      >
                        {suggestion}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            messages.map((m) =>
              m.role === 'user' ? (
                <div key={m.id} className="flex justify-end">
                  <p className="max-w-[85%] bg-ink px-4 py-2.5 text-base whitespace-pre-wrap text-canvas">
                    <span className="sr-only">{copy.you}: </span>
                    {m.content}
                  </p>
                </div>
              ) : (
                <AssistantMessage key={m.id} m={m} copy={copy} toHref={toHref} />
              ),
            )
          )}
        </div>

        <form onSubmit={handleSubmit} className="border-t border-line px-4 pt-3 pb-4">
          <div className="flex items-end gap-2">
            <label htmlFor={inputId} className="sr-only">
              {copy.placeholder}
            </label>
            <textarea
              id={inputId}
              ref={inputRef}
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={copy.placeholder}
              aria-describedby={`${counterId} ${privacyId}`}
              aria-invalid={isTooLong || undefined}
              className="[field-sizing:content] max-h-32 min-h-11 min-w-0 flex-1 resize-none border border-line-strong bg-canvas px-3.5 py-2.5 text-base text-ink placeholder:text-subtle focus:border-accent"
            />
            {isBusy ? (
              <button
                type="button"
                onClick={stop}
                aria-label={copy.stop}
                title={copy.stop}
                className="inline-flex size-11 shrink-0 items-center justify-center border border-line-strong text-ink hover:bg-surface"
              >
                <Icon name="stop" size={16} />
              </button>
            ) : (
              <button
                type="submit"
                disabled={!input.trim() || isTooLong}
                aria-label={copy.send}
                title={copy.send}
                className="inline-flex size-11 shrink-0 items-center justify-center bg-ink text-canvas transition-opacity disabled:opacity-40"
              >
                <Icon name="send" size={16} />
              </button>
            )}
          </div>
          <div className="mt-2 flex items-start justify-between gap-3 wrap-anywhere">
            <p id={privacyId} className="text-sm leading-relaxed text-subtle">
              {copy.privacy}{' '}
              <Link
                href={`${localePath(locale, caseStudyPath({ kind: 'personal', slug: 'portfolio' }))}#ask-ai`}
                className="underline underline-offset-2 hover:text-ink"
              >
                {copy.howItWorks}
              </Link>
            </p>
            <span
              id={counterId}
              className={`shrink-0 font-mono text-sm tabular-nums ${isTooLong ? 'text-caution' : 'text-subtle'}`}
            >
              {input.length}/{askLimits.messageChars}
            </span>
          </div>
        </form>
      </div>
    </>
  )
}

function AssistantMessage({
  m,
  copy,
  toHref,
}: {
  m: ChatMessage
  copy: AskWidgetCopy
  toHref: (href: string) => string
}) {
  const cite = (n: number) => m.sources?.find((s) => s.n === n)
  const cited = citedNumbers(m.content)
    .map(cite)
    .filter((s): s is AskSource => Boolean(s))
  // 同じページの複数箇所を引用していても、参照元の一覧には一度だけ載せる。
  const links = cited.filter((s, i) => cited.findIndex((x) => x.href === s.href) === i)

  return (
    <div className="text-base leading-relaxed text-ink-soft">
      <span className="sr-only">{copy.assistant}: </span>
      {m.pending && !m.content ? (
        <p className="flex items-center gap-2 text-muted">
          <span className="flex gap-1" aria-hidden="true">
            {[0, 150, 300].map((d) => (
              <span
                key={d}
                className="size-1.5 rounded-full bg-accent motion-safe:animate-pulse [.motion-off_&]:animate-none"
                style={{ animationDelay: `${d}ms` }}
              />
            ))}
          </span>
          {copy.thinking}
        </p>
      ) : null}
      {m.content ? <Markdown text={m.content} cite={cite} toHref={toHref} /> : null}
      {m.stopped ? <p className="mt-2 text-sm text-subtle">{copy.stopped}</p> : null}
      {m.error ? (
        <p
          role="alert"
          className="mt-2 border border-caution/30 bg-caution-soft px-3 py-2 text-caution"
        >
          {copy.errors[m.error]}
        </p>
      ) : null}
      {!m.pending && links.length > 0 ? (
        <div className="mt-3 border-t border-line pt-3">
          <p className="text-sm font-semibold text-subtle">
            {copy.sourcesTitle}
            {m.cached ? <span className="ml-2">· {copy.cachedNote}</span> : null}
            {m.retrieval === 'keyword' ? <span className="ml-2">· {copy.keywordNote}</span> : null}
          </p>
          <ul className="mt-2 grid gap-1">
            {links.map((s) => (
              <li key={s.id}>
                <Link
                  href={toHref(s.href)}
                  className="inline-flex max-w-full items-center gap-2 text-sm text-accent-strong underline underline-offset-2"
                >
                  <span className="font-mono">[{s.n}]</span>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  )
}
