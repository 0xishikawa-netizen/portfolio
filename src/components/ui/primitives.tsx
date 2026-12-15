import Link from 'next/link'
import type { ReactNode } from 'react'
import { Icon } from './Icon'

/** 各ページの先頭。`h1` はページごとにここだけで使う。 */
export function PageHeader({
  title,
  lead,
  breadcrumbs,
  children,
}: {
  title: string
  lead?: string
  breadcrumbs?: { label: string; items: { href: string; label: string }[] }
  children?: ReactNode
}) {
  return (
    <header className="pb-10">
      {breadcrumbs ? (
        <nav aria-label={breadcrumbs.label} className="mb-4 print:hidden">
          <ol className="flex flex-wrap items-center gap-x-2 text-sm text-muted">
            {breadcrumbs.items.map((item) => (
              <li key={item.href} className="flex items-center gap-2">
                <Link href={item.href} className="inline-block py-2 underline underline-offset-4">
                  {item.label}
                </Link>
                <span aria-hidden="true">›</span>
              </li>
            ))}
          </ol>
        </nav>
      ) : null}
      <h1 className="text-[1.6rem] leading-snug font-semibold text-ink sm:text-3xl">{title}</h1>
      {lead ? <p className="mt-3 max-w-2xl text-muted">{lead}</p> : null}
      {children}
    </header>
  )
}

/** 見出し付きの節。右端の空き要素は、黒猫がときどき現れる足場。 */
export function Section({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 py-8">
      <div className="flex items-end justify-between gap-4 border-b border-line-strong pb-2">
        <h2 id={`${id}-title`} className="text-xl font-semibold text-ink">
          {title}
        </h2>
        <span data-cat-perch={id} aria-hidden="true" className="relative block h-px w-24" />
      </div>
      <div className="pt-6">{children}</div>
    </section>
  )
}

/** ページ全体を包む幅と余白。 */
export function PageBody({ children }: { children: ReactNode }) {
  return <div className="container-page pt-8 pb-16 lg:pt-12">{children}</div>
}

/** 全体が押せるカード。リンクは見出しに置き、当たり判定だけを広げる。 */
export function LinkCard({
  href,
  title,
  badge,
  headingLevel: Heading = 'h2',
  children,
}: {
  href: string
  title: string
  badge?: string
  headingLevel?: 'h2' | 'h3'
  children: ReactNode
}) {
  return (
    <article className="group card relative flex flex-col gap-3 card-interactive p-5">
      {badge ? <StatusBadge label={badge} /> : null}
      <Heading className="flex items-start justify-between gap-3 text-lg font-semibold text-ink">
        <Link href={href} className="after:absolute after:inset-0">
          {title}
        </Link>
        <Icon name="arrow-right" size={18} className="mt-1 shrink-0 text-accent" />
      </Heading>
      {children}
    </article>
  )
}

export function TagList({ items, label }: { items: readonly string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="border border-line px-2 py-0.5 text-sm text-ink-soft">
          {item}
        </li>
      ))}
    </ul>
  )
}

export function StatusBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex w-fit items-center gap-2 text-sm font-medium text-accent">
      <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
      {label}
    </span>
  )
}

/** 箇条書き。 */
export function BulletList({ items }: { items: readonly string[] }) {
  return (
    <ul className="max-w-3xl list-disc space-y-2 pl-5 text-ink-soft marker:text-subtle">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}
