import Link from 'next/link'
import type { ReactNode } from 'react'
import type { AskSource } from '@/ask/config'

/**
 * 回答を表示するための、最小限で安全な Markdown レンダラー。
 * 段落、箇条書きと番号付きリスト、### の見出し、**太字**、`code`、[n] の出典番号に対応する。
 * すべて React のテキストノードとして描画し、HTML は挿入しない。
 */
type Cite = (n: number) => AskSource | undefined

function inline(
  text: string,
  cite: Cite,
  toHref: (href: string) => string,
  key: string,
): ReactNode[] {
  const out: ReactNode[] = []
  const re = /(\*\*[^*]+\*\*|`[^`]+`|\[(\d{1,2})\])/g
  let last = 0
  let i = 0
  for (const m of text.matchAll(re)) {
    const idx = m.index ?? 0
    if (idx > last) out.push(text.slice(last, idx))
    const token = m[0]
    const k = `${key}-${i++}`
    if (token.startsWith('**')) {
      out.push(
        <strong key={k} className="font-semibold text-ink">
          {token.slice(2, -2)}
        </strong>,
      )
    } else if (token.startsWith('`')) {
      out.push(
        <code key={k} className="rounded bg-surface-sunken px-1 py-0.5 font-mono text-[0.85em]">
          {token.slice(1, -1)}
        </code>,
      )
    } else {
      const source = cite(Number(m[2]))
      out.push(
        source ? (
          <Link
            key={k}
            href={toHref(source.href)}
            title={source.title}
            className="mx-0.5 inline-flex h-4 min-w-4 -translate-y-1 items-center justify-center rounded bg-accent-soft px-1 font-mono text-xs font-semibold text-accent-strong no-underline hover:bg-accent hover:text-canvas"
          >
            {source.n}
          </Link>
        ) : null,
      )
    }
    last = idx + token.length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

export function Markdown({
  text,
  cite,
  toHref,
}: {
  text: string
  cite: Cite
  toHref: (href: string) => string
}) {
  const blocks: ReactNode[] = []
  const lines = text.replace(/\r/g, '').split('\n')
  let list: { ordered: boolean; items: string[] } | null = null
  let para: string[] = []
  let b = 0

  const flushPara = () => {
    if (para.length) {
      const k = `p${b++}`
      blocks.push(<p key={k}>{inline(para.join(' '), cite, toHref, k)}</p>)
      para = []
    }
  }
  const flushList = () => {
    if (list) {
      const k = `l${b++}`
      const items = list.items.map((it, j) => (
        <li key={j}>{inline(it, cite, toHref, `${k}-${j}`)}</li>
      ))
      blocks.push(
        list.ordered ? (
          <ol key={k} className="list-decimal space-y-1 pl-5 marker:text-subtle">
            {items}
          </ol>
        ) : (
          <ul key={k} className="list-disc space-y-1 pl-5 marker:text-subtle">
            {items}
          </ul>
        ),
      )
      list = null
    }
  }

  for (const raw of lines) {
    const line = raw.trim()
    const bullet = line.match(/^[-*•]\s+(.*)$/)
    const numbered = line.match(/^\d+[.)]\s+(.*)$/)
    const heading = line.match(/^#{1,6}\s+(.*)$/)
    if (!line) {
      flushPara()
      flushList()
    } else if (heading) {
      flushPara()
      flushList()
      const k = `h${b++}`
      blocks.push(
        <p key={k} className="font-semibold text-ink">
          {inline(heading[1] ?? '', cite, toHref, k)}
        </p>,
      )
    } else if (bullet || numbered) {
      flushPara()
      const ordered = Boolean(numbered)
      if (list && list.ordered !== ordered) flushList()
      list ??= { ordered, items: [] }
      list.items.push((bullet?.[1] ?? numbered?.[1] ?? '').trim())
    } else {
      flushList()
      para.push(line)
    }
  }
  flushPara()
  flushList()
  return <div className="space-y-2.5">{blocks}</div>
}

/** 回答で使われた出典番号を、最初に現れた順に並べたもの。 */
export function citedNumbers(text: string): number[] {
  const seen: number[] = []
  for (const m of text.matchAll(/\[(\d{1,2})\]/g)) {
    const n = Number(m[1])
    if (!seen.includes(n)) seen.push(n)
  }
  return seen
}
