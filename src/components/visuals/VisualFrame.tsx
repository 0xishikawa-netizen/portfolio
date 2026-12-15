import type { ReactNode } from 'react'

/** 図に共通の <figure> の枠: 見出しの帯と説明文。 */
export function VisualFrame({
  title,
  caption,
  badge,
  children,
}: {
  title: string
  caption?: string
  badge?: string
  children: ReactNode
}) {
  return (
    <figure className="break-inside-avoid border border-line-strong bg-surface-raised">
      <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-4 sm:px-6">
        <p className="text-sm font-semibold text-ink">{title}</p>
        {badge ? (
          <span className="rounded-full border border-dashed border-line-strong px-2.5 py-0.5 font-mono text-sm text-muted uppercase">
            {badge}
          </span>
        ) : null}
      </div>
      <div className="p-4 sm:p-8">{children}</div>
      {caption ? (
        <figcaption className="border-t border-line px-4 py-3 text-sm text-subtle sm:px-6">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  )
}

/** 図の要素の間に置く小さな丸い矢印。スマホでは下向き、`bp` 以上では右向き。 */
export function Connector({ bp }: { bp: 'md' | 'lg' }) {
  const pos =
    bp === 'md'
      ? 'md:top-1/2 md:-right-3 md:bottom-auto md:left-auto md:translate-x-0 md:-translate-y-1/2'
      : 'lg:top-1/2 lg:-right-3 lg:bottom-auto lg:left-auto lg:translate-x-0 lg:-translate-y-1/2'
  const rot = bp === 'md' ? 'rotate-90 md:rotate-0' : 'rotate-90 lg:rotate-0'
  return (
    <span
      aria-hidden="true"
      className={`absolute -bottom-3 left-1/2 z-10 grid size-5 -translate-x-1/2 place-items-center rounded-full border border-line bg-canvas text-subtle ${pos}`}
    >
      <svg
        width="10"
        height="10"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className={rot}
      >
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </svg>
    </span>
  )
}
